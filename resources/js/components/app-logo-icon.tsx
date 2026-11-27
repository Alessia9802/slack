import { SVGAttributes, useId } from 'react';

/**
 * Teamchat logo: a speech bubble with a channel "#" cut out.
 * Uses currentColor, so it follows the surrounding text color.
 */
export default function AppLogoIcon(props: SVGAttributes<SVGElement>) {
    const maskId = useId();

    return (
        <svg {...props} viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
            <mask id={maskId}>
                <rect width="40" height="40" fill="white" />
                <g stroke="black" strokeWidth="3" strokeLinecap="round">
                    <path d="M16 10 14 26M25 10 23 26M11 15h18M10 21h18" />
                </g>
            </mask>
            <path mask={`url(#${maskId})`} d="M9 3h22a6 6 0 0 1 6 6v16a6 6 0 0 1-6 6H18l-8 6.5V31H9a6 6 0 0 1-6-6V9a6 6 0 0 1 6-6Z" />
        </svg>
    );
}
