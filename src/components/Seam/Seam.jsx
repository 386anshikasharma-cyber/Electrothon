
export default function Seam({ color = "#72566F", height = "12vh" }) {
    return (
        <div style={{ position: "relative", height: 0, zIndex: 5 }}>
            <div
                aria-hidden="true"
                style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height,
                    transform: "translateY(-50%)",
                    pointerEvents: "none",
                    background: `linear-gradient(
                        to bottom,
                        transparent 0%,
                        ${color} 50%,
                        transparent 100%
                    )`,
                }}
            />
        </div>
    );
}
