"use client";

import { Cinzel } from "next/font/google";

const cinzel = Cinzel({
    subsets: ["latin"],
    variable: "--font-cinzel",
});


import { useEffect, useRef, useState } from "react";
import "./contactus.css";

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
        let timer;
        let index = 0;

        const perches = [
            ["name", 0.05],
            ["email", 0.9],
            ["message", 0.5],
            ["send", 0.5],
            ["message", 0.02],
            ["email", 0.1],
        ];

        function spot(element, along = 0.95) {
            const r = element.getBoundingClientRect();
            const s = stage.getBoundingClientRect();
            const w = cat.offsetWidth;

            return {
                x: r.left - s.left + (r.width - w) * along,
                y: r.top - s.top - w * 0.92,
            };
        }

        function jump(element, along = 0.95) {
            if (!element) return;

            const to = spot(element, along);
            const from = pos;

            const move = (x, y, sx = 1, sy = 1) =>
                `translate(${x}px, ${y}px) scale(${sx}, ${sy})`;

            pos = to;
            cat.style.transform = move(to.x, to.y);

            if (calm) return;

            cat.animate(
                [
                    { transform: move(from.x, from.y) },
                    {
                        transform: move(from.x, from.y, 1.15, 0.8),
                        offset: 0.15,
                    },
                    {
                        transform: move(
                            (from.x + to.x) / 2,
                            Math.min(from.y, to.y) - cat.offsetWidth,
                            0.9,
                            1.12
                        ),
                        offset: 0.55,
                    },
                    {
                        transform: move(to.x, to.y, 1.15, 0.82),
                        offset: 0.88,
                    },
                    { transform: move(to.x, to.y) },
                ],
                { duration: 750, easing: "ease-in-out" }
            );
        }

        function wander() {
            clearInterval(timer);

            if (!calm) {
                timer = setInterval(() => {
                    const [id, along] = perches[index++ % perches.length];
                    jump(fields[id], along);
                }, 2600);
            }
        }

        function handleCatClick() {
            const [id, along] = perches[index++ % perches.length];
            jump(fields[id], along);
        }

        function handleResize() {
            pos = spot(fields.name, 0.05);
            cat.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
        }

        const focusHandlers = [];

        Object.values(fields).forEach((element) => {
            if (!element) return;

            const onFocus = () => {
                clearInterval(timer);
                jump(element);
            };

            const onBlur = () => wander();

            element.addEventListener("focus", onFocus);
            element.addEventListener("blur", onBlur);

            focusHandlers.push(() => {
                element.removeEventListener("focus", onFocus);
                element.removeEventListener("blur", onBlur);
            });
        });

        cat.addEventListener("click", handleCatClick);
        window.addEventListener("resize", handleResize);

        handleResize();
        wander();

        return () => {
            clearInterval(timer);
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
        } catch (error) {
            setStatus(
                "Message not sent. Try again, or email spec@nith.ac.in."
            );
        } finally {
            setSending(false);
        }
    }

    return (
        <main
            className={`contact-stage ${cinzel.variable}`}
            ref={stageRef}
        >
            <form className="contact-form" onSubmit={handleSubmit}>
                <h1>Contact Us</h1>

                <label className="contact-name-label">
                    <span>Name</span>
                    <input
                        ref={nameRef}
                        id="contact-name"
                        name="name"
                        placeholder="Enter your name"
                        autoComplete="name"
                        required
                    />
                </label>

                <label className="contact-email-label">
                    <span>Email</span>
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

                <label className="contact-message-label">
                    <span>Message</span>
                    <textarea
                        ref={messageRef}
                        id="contact-message"
                        name="message"
                        placeholder="Enter your message"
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

                <button
                    ref={sendRef}
                    className="contact-send"
                    type="submit"
                    disabled={sending}
                >
                    Send Message
                </button>

                <p className="contact-status" role="status">
                    {status}
                </p>
            </form>

            <button
                ref={catRef}
                className="contact-cat"
                type="button"
                aria-label="Make the cat jump"
            >
                <img src="/images/contact-cat.webp" alt="" />
            </button>
        </main>
    );
}
