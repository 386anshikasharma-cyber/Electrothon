"use client";

import { Nunito } from "next/font/google";
import { useEffect, useRef, useState } from "react";
import { kogama, norwester, orewa } from "@/app/fonts";
import { assetPath } from "@/lib/assetPath";
import "./contactus.css";

const nunitoBody = Nunito({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
    display: "swap",
    variable: "--font-contact-nunito",
});

const PERCHES = [
    { key: "name", along: 0.78 },
    { key: "name", along: 0.22 },
    { key: "email", along: 0.85 },
    { key: "email", along: 0.2 },
    { key: "message", along: 0.92 },
    { key: "message", along: 0.5 },
    { key: "message", along: 0.08 },
];

export default function ContactUs() {
    const stageRef = useRef(null);
    const catRef = useRef(null);
    const nameRef = useRef(null);
    const emailRef = useRef(null);
    const messageRef = useRef(null);
    const sendRef = useRef(null);

    const [sending, setSending] = useState(false);
    const [status, setStatus] = useState("");

    useEffect(() => {
        const stage = stageRef.current;
        const cat = catRef.current;

        if (!stage || !cat) return;

        const calm = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        const fields = {
            name: nameRef.current,
            email: emailRef.current,
            message: messageRef.current,
            send: sendRef.current,
        };

        let pos = { x: 0, y: 0 };
        let currentPerch = { key: "message", along: 0.92 };
        let timer = null;
        let activeAnim = null;

        function spot(element, along = 0.88) {
            const r = element.getBoundingClientRect();
            const s = stage.getBoundingClientRect();
            const w = cat.offsetWidth || 84;
            const h = cat.offsetHeight || 84;

            return {
                x: r.left - s.left + (r.width - w) * along,
                y: r.top - s.top - h * 0.86,
            };
        }

        function place(perch) {
            const element = fields[perch.key];
            if (!element) return;
            currentPerch = perch;
            pos = spot(element, perch.along);
            cat.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
        }

        function pickRandomPerch() {
            const candidates = PERCHES.filter(
                (p) =>
                    p.key !== currentPerch.key ||
                    Math.abs(p.along - currentPerch.along) > 0.2
            );
            const pool = candidates.length ? candidates : PERCHES;
            return pool[Math.floor(Math.random() * pool.length)];
        }

        function jump(element, along = 0.88, key = null) {
            if (!element) return;

            if (key) {
                currentPerch = { key, along };
            }

            const to = spot(element, along);
            const from = pos;
            const tilt = to.x < from.x ? -7 : to.x > from.x ? 7 : 0;

            const move = (x, y, sx = 1, sy = 1, rot = 0) =>
                `translate(${x}px, ${y}px) scale(${sx}, ${sy}) rotate(${rot}deg)`;

            pos = to;

            if (activeAnim) {
                activeAnim.cancel();
                activeAnim = null;
            }

            cat.style.transform = move(to.x, to.y);

            if (calm) return;

            const arcHeight = Math.max(46, Math.min(115, cat.offsetWidth * 1.15));

            activeAnim = cat.animate(
                [
                    { transform: move(from.x, from.y, 1, 1, 0) },
                    {
                        transform: move(from.x, from.y, 1.14, 0.8, 0),
                        offset: 0.16,
                    },
                    {
                        transform: move(
                            (from.x + to.x) / 2,
                            Math.min(from.y, to.y) - arcHeight,
                            0.9,
                            1.14,
                            tilt
                        ),
                        offset: 0.54,
                    },
                    {
                        transform: move(to.x, to.y, 1.14, 0.82, 0),
                        offset: 0.86,
                    },
                    { transform: move(to.x, to.y, 1, 1, 0) },
                ],
                { duration: 760, easing: "cubic-bezier(0.32, 0.08, 0.24, 1)" }
            );
        }

        function scheduleNextJump() {
            clearTimeout(timer);
            if (calm) return;

            const delay = 2200 + Math.random() * 1400;
            timer = setTimeout(() => {
                const next = pickRandomPerch();
                jump(fields[next.key], next.along, next.key);
                scheduleNextJump();
            }, delay);
        }

        function handleCatClick() {
            const next = pickRandomPerch();
            jump(fields[next.key], next.along, next.key);
            scheduleNextJump();
        }

        function handleResize() {
            place(currentPerch);
        }

        const focusHandlers = [];

        Object.entries(fields).forEach(([key, element]) => {
            if (!element) return;

            const along = key === "message" ? 0.92 : key === "send" ? 0.5 : 0.85;

            const onFocus = () => {
                clearTimeout(timer);
                jump(element, along, key);
            };

            const onBlur = () => {
                scheduleNextJump();
            };

            element.addEventListener("focus", onFocus);
            element.addEventListener("blur", onBlur);

            focusHandlers.push(() => {
                element.removeEventListener("focus", onFocus);
                element.removeEventListener("blur", onBlur);
            });
        });

        const resizeObserver = new ResizeObserver(() => {
            place(currentPerch);
        });
        resizeObserver.observe(stage);

        cat.addEventListener("click", handleCatClick);
        window.addEventListener("resize", handleResize);

        place(currentPerch);
        scheduleNextJump();

        if (document.fonts?.ready) {
            document.fonts.ready.then(() => {
                place(currentPerch);
            });
        }

        return () => {
            clearTimeout(timer);
            if (activeAnim) {
                activeAnim.cancel();
            }
            resizeObserver.disconnect();
            cat.removeEventListener("click", handleCatClick);
            window.removeEventListener("resize", handleResize);
            focusHandlers.forEach((cleanup) => cleanup());
        };
    }, []);

    async function handleSubmit(e) {
        e.preventDefault();

        const form = e.currentTarget;
        const data = Object.fromEntries(new FormData(form));

        data._subject = "Electrothon contact form: " + data.name;

        setSending(true);
        setStatus("Sending your message...");

        try {
            const response = await fetch(
                "https://formsubmit.co/ajax/spec@nith.ac.in",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Accept: "application/json",
                    },
                    body: JSON.stringify(data),
                }
            );

            const result = await response.json();

            if (!response.ok || String(result.success) !== "true") {
                throw new Error(result.message);
            }

            form.reset();
            setStatus("Message sent. We'll reply by email.");
        } catch {
            setStatus(
                "Message not sent. Try again, or email spec@nith.ac.in."
            );
        } finally {
            setSending(false);
        }
    }

    return (
        <section
            id="contacts"
            className={`contact-stage ${orewa.variable} ${kogama.variable} ${norwester.variable} ${nunitoBody.variable}`}
            style={{
                backgroundImage: `url("${assetPath("/images/contact-us-new-bg.png")}")`,
            }}
            ref={stageRef}
            aria-labelledby="contact-hero-title"
        >
            <h2 id="contact-hero-title" className="contact-hero-title">
                <span>Let&apos;s talk about everything</span>
                <span className="contact-hero-bang">!</span>
            </h2>

            <form className="contact-card" onSubmit={handleSubmit}>
                <h3 className="contact-card-title">Contact Us</h3>

                <div className="contact-row">
                    <label className="contact-field" htmlFor="contact-name">
                        <span className="contact-label">Name</span>
                        <input
                            ref={nameRef}
                            id="contact-name"
                            name="name"
                            type="text"
                            placeholder="Enter your name"
                            autoComplete="name"
                            required
                        />
                    </label>

                    <label className="contact-field" htmlFor="contact-email">
                        <span className="contact-label">Email</span>
                        <input
                            ref={emailRef}
                            id="contact-email"
                            name="email"
                            type="email"
                            placeholder="Enter your email"
                            autoComplete="email"
                            required
                        />
                    </label>
                </div>

                <label className="contact-field" htmlFor="contact-message">
                    <span className="contact-label">Message</span>
                    <textarea
                        ref={messageRef}
                        id="contact-message"
                        name="message"
                        placeholder="Write your message here..."
                        required
                    />
                </label>

                <input
                    className="contact-honeypot"
                    name="_honey"
                    tabIndex="-1"
                    aria-hidden="true"
                    autoComplete="off"
                />

                <div className="contact-actions">
                    <button
                        ref={sendRef}
                        className="contact-send"
                        type="submit"
                        disabled={sending}
                    >
                        {sending ? "Sending..." : "Send Message"}
                    </button>
                </div>

                <p className="contact-status" role="status">
                    {status}
                </p>
            </form>

            <button
                ref={catRef}
                className="contact-cat"
                type="button"
                aria-label="Make the cat jump"
                title="Click to make the cat jump"
            >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src={assetPath("/images/contact-cat.webp")}
                    alt=""
                    draggable={false}
                />
            </button>
        </section>
    );
}
