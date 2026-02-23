interface LogoProps {
    className?: string;
    scrolled?: boolean;
    isHome?: boolean;
}

function Logo({ className = "" }: LogoProps) {
    const redColor = "#E62C5B";
    const blueColor = "#2B3990";

    return (
        <div className={`flex items-center gap-4 ${className} relative z-[999] opacity-100 visible select-none mr-2`}>
            {/* Exact Icon Recreation from Image */}
            <div className="shrink-0">
                <svg
                    width="70"
                    height="54"
                    viewBox="0 0 400 300"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-auto h-12 lg:h-14"
                >
                    {/* Tilted Blue Bars */}
                    <path d="M50 220L75 220L82 170L57 170Z" fill={blueColor} />
                    <path d="M90 220L120 220L130 130L100 130Z" fill={blueColor} />
                    <path d="M135 220L170 220L185 80L150 80Z" fill={blueColor} />

                    {/* Checkmark Stroke */}
                    <path
                        d="M40 230L140 285L380 40"
                        stroke={blueColor}
                        strokeWidth="28"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />

                    {/* Two Page Arcs */}
                    <path
                        d="M180 180C180 180 240 50 340 30"
                        stroke={blueColor}
                        strokeWidth="16"
                        strokeLinecap="round"
                        opacity="0.9"
                    />
                    <path
                        d="M210 215C210 215 270 85 370 65"
                        stroke={blueColor}
                        strokeWidth="16"
                        strokeLinecap="round"
                        opacity="0.7"
                    />
                </svg>
            </div>

            {/* Logo Text - Classical Serif Styling */}
            <div className="flex flex-col -space-y-1.5 py-1">
                <span className="font-serif font-black text-[38px] lg:text-[45px] tracking-tight leading-none" style={{ color: redColor }}>
                    Gichuri
                </span>
                <span className="font-serif font-bold text-[29px] lg:text-[35px] tracking-tight leading-none" style={{ color: blueColor }}>
                    & Partners
                </span>
            </div>
        </div>
    );
}

export default Logo;
