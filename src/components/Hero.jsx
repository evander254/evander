import ProfileImage from '../assets/IMG-20230425-WA0030-removebg-preview.png';

export default function Hero() {
    return (
        <section className="pt-[180px] pb-[200px] relative overflow-hidden" id="home">
            {/* Background Glows */}
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_30%_50%,rgba(0,229,255,0.08),transparent_55%),radial-gradient(circle_at_70%_20%,rgba(0,140,255,0.06),transparent_50%)] pointer-events-none" />

            <div className="max-w-[1200px] mx-auto px-5">
                <div className="grid grid-cols-1 md:grid-cols-[1fr_1.2fr] items-center gap-[60px] text-center md:text-left">

                    {/* Image */}
                    <div className="flex justify-center order-1 md:order-none animate-float">
                        <img
                            src={ProfileImage}
                            alt="James Agwaro Olambo – Software Engineer"
                            className="max-w-[360px] w-full rounded-[18px] bg-gradient-to-br from-accent/15 to-black/40 p-[12px] shadow-[0_0_40px_rgba(0,229,255,0.25),0_15px_60px_rgba(0,0,0,0.6)] backdrop-blur-sm"
                            loading="lazy"
                        />
                    </div>

                    {/* Text */}
                    <div className="order-2 md:order-none mt-[30px] md:mt-0 animate-fade-in">
                        <div className="inline-block py-[10px] px-[22px] rounded-full border border-accent text-accent bg-[#12122a]/90 shadow-[0_0_20px_rgba(0,229,255,0.25)] mb-[25px]">
                            Your coding solution
                        </div>

                        <h1 className="text-[2.4rem] md:text-[3.3rem] font-bold mb-[20px] leading-[1.2]">
                            Hi, I’m <span className="text-gradient">James Agwaro Olambo</span>
                        </h1>

                        <p className="text-text-muted text-[1.15rem] max-w-[640px] mb-[35px] mx-auto md:mx-0">
                            I am a software engineer with over eleven years of professional experience
                            designing and developing secure, scalable, and user-focused web applications
                            for businesses, startups, and organizations.
                        </p>

                        <a href="#projects" className="inline-block py-[15px] px-[36px] bg-gradient-to-r from-accent to-[#4cf3ff] text-black font-bold rounded-xl transition duration-300 hover:-translate-y-1 hover:shadow-[0_15px_35px_rgba(0,229,255,0.35)]">
                            View My Projects
                        </a>
                    </div>

                </div>
            </div>

            {/* Wave Divider */}
            <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
                <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-[calc(111%+1.3px)] h-[100px] text-bg-soft fill-current theme-transition">
                    <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
                </svg>
            </div>
        </section>
    );
}
