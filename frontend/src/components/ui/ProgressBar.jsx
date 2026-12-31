import {useEffect, useRef, useState} from "react";

export function ProgressBar({ percent = 70 }) {
    const ref = useRef(null)
    const [started, setStarted] = useState(false)
    const [current, setCurrent] = useState(0)

    useEffect(() => {
        const el = ref.current
        if (!el) return

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !started) {
                    setStarted(true)
                    observer.disconnect()
                }
            },
            { threshold: 0.3 }
        );

        observer.observe(el)
        return () => observer.disconnect()
    }, [started])

    useEffect(() => {
        if (!started) return

        const duration = 1300
        const start = performance.now()

        let raf;
        const tick = (now) => {
            const progress = Math.min((now - start) / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            setCurrent(Math.round(eased * percent))
            if (progress < 1) raf = requestAnimationFrame(tick)
        };

        raf = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(raf)
    }, [started, percent])

    return (
        <div ref={ref}
             className="progress-bar flex flex-wrap gap-2 justify-between items-center w-full">
            <div
                className="scale"
                style={{ "--percent": `${current}%` }}></div>
            <h5 className="percentages whitespace-nowrap shrink-0">
                [ {current}% ]
            </h5>
        </div>
    );
}
export default ProgressBar