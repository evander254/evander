export default function Contact() {
    return (
        <section id="contact" className="py-[110px] text-center relative overflow-hidden">
            {/* Wave from Skills */}
            <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] rotate-180">
                <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-[calc(111%+1.3px)] h-[60px] text-bg-soft fill-current">
                    <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
                </svg>
            </div>

            {/* Background Glow */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="max-w-[1200px] mx-auto px-5 relative z-10 pt-[50px]">
                <h2 className="text-[2.4rem] mb-[70px] after:content-[''] after:block after:w-[70px] after:h-[4px] after:bg-accent after:mx-auto after:mt-[16px] font-bold">
                    Contact
                </h2>

                <p className="max-w-[620px] mx-auto mb-[40px] text-text-muted">
                    Interested in working together or have a project in mind?
                    Let’s connect and discuss how I can help.
                </p>

                <a href="mailto:james@example.com" className="inline-block py-[15px] px-[36px] bg-gradient-to-r from-accent to-[#4cf3ff] text-black font-bold rounded-xl transition duration-300 hover:-translate-y-1 hover:shadow-[0_15px_35px_rgba(0,229,255,0.35)] animate-float">
                    Email Me
                </a>

                <div className="flex justify-center gap-[18px] mt-[50px]">
                    <a href="#" className="w-[52px] h-[52px] rounded-full glass flex items-center justify-center text-white transition duration-300 hover:bg-accent hover:text-black hover:-translate-y-1">
                        <i className="fab fa-github"></i>
                    </a>
                    <a href="#" className="w-[52px] h-[52px] rounded-full glass flex items-center justify-center text-white transition duration-300 hover:bg-accent hover:text-black hover:-translate-y-1">
                        <i className="fab fa-linkedin-in"></i>
                    </a>
                    <a href="#" className="w-[52px] h-[52px] rounded-full glass flex items-center justify-center text-white transition duration-300 hover:bg-accent hover:text-black hover:-translate-y-1">
                        <i className="fab fa-twitter"></i>
                    </a>
                </div>
            </div>
        </section>
    );
}
