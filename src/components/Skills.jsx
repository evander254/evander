export default function Skills() {
    const skills = {
        Frontend: ["HTML5, CSS3, JavaScript (ES6+)", "React, Vue", "Responsive UI / UX"],
        Backend: ["PHP, Node.js, Python", "REST APIs", "SQL & NoSQL Databases"],
        "Tools & Deployment": ["Git & GitHub", "Docker, CI/CD", "AWS, Vercel"]
    };

    return (
        <section id="skills" className="py-[110px] bg-bg-soft relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-[1200px] mx-auto px-5 relative z-10">
                <h2 className="text-center text-[2.4rem] mb-[70px] after:content-[''] after:block after:w-[70px] after:h-[4px] after:bg-accent after:mx-auto after:mt-[16px] font-bold">
                    Technical Skills
                </h2>

                <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-[32px]">
                    {Object.entries(skills).map(([category, items], idx) => (
                        <div
                            key={category}
                            className={`glass p-[30px] rounded-xl hover:bg-card/80 transition duration-300 animate-fade-in delay-${(idx + 1) * 100}`}
                        >
                            <h3 className="text-accent mb-[18px] font-bold text-xl">{category}</h3>
                            <ul>
                                {items.map((item, idxx) => (
                                    <li key={idxx} className="list-none mb-[12px] text-text-muted pl-[18px] relative before:content-['▹'] before:text-accent before:absolute before:left-0">
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
