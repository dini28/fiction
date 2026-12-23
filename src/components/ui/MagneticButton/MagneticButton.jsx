import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import './MagneticButton.css';

const MagneticButton = ({ children, className = '', onClick, href, to, ...props }) => {
    const buttonRef = useRef(null);
    const textRef = useRef(null);

    useGSAP(() => {
        const button = buttonRef.current;
        const text = textRef.current;
        if (!button) return;

        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReducedMotion) return;

        const xTo = gsap.quickTo(button, "x", { duration: 0.6, ease: "power3.out" });
        const yTo = gsap.quickTo(button, "y", { duration: 0.6, ease: "power3.out" });

        const textXTo = gsap.quickTo(text, "x", { duration: 0.6, ease: "power3.out" });
        const textYTo = gsap.quickTo(text, "y", { duration: 0.6, ease: "power3.out" });

        const handleMouseMove = (e) => {
            const { clientX, clientY } = e;
            const { left, top, width, height } = button.getBoundingClientRect();
            const x = clientX - (left + width / 2);
            const y = clientY - (top + height / 2);

            xTo(x * 0.35);
            yTo(y * 0.35);

            if (text) {
                textXTo(x * 0.1);
                textYTo(y * 0.1);
            }
        };

        const handleMouseLeave = () => {
            xTo(0);
            yTo(0);
            if (text) {
                textXTo(0);
                textYTo(0);
            }
        };

        button.addEventListener("mousemove", handleMouseMove);
        button.addEventListener("mouseleave", handleMouseLeave);

        return () => {
            button.removeEventListener("mousemove", handleMouseMove);
            button.removeEventListener("mouseleave", handleMouseLeave);
        };
    }, { scope: buttonRef });

    const sharedProps = {
        ref: buttonRef,
        className: `magnetic-btn ${className}`,
        onClick,
        ...props,
    };

    const content = (
        <span ref={textRef} className="magnetic-text-wrapper">
            {children}
        </span>
    );

    if (to) {
        return <Link to={to} {...sharedProps}>{content}</Link>;
    }

    if (href) {
        return <a href={href} {...sharedProps}>{content}</a>;
    }

    return <button type="button" {...sharedProps}>{content}</button>;
};

export default MagneticButton;
