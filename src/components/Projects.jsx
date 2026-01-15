export default function Projects() {
    const projects = [
        {
            title: "Ademba Motors",
            desc: "Automotive dealership website with vehicle listings, booking features, and admin management.",
            img: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45",
            link: "https://ademba-motors.vercel.app"
        },
        {
            title: "On-Lab",
            desc: "Laboratory management system supporting sample tracking, reporting, and workflow automation.",
            img: "https://images.unsplash.com/photo-1532094349884-543bc11b234d",
            link: "https://on-lab.vercel.app"
        },
        {
            title: "Teknotiba",
            desc: "Technology blog sharing tutorials, insights, and resources for developers.",
            img: "https://images.unsplash.com/photo-1457305237443-44c3d5a30b89",
            link: "http://www.teknotiba.com"
        }
    ];

    return (
        <section id="projects" className="py-[110px] relative">
            {/* Background Glow for Glass Effect */}
            <div className="absolute top-1/4 left-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="max-w-[1200px] mx-auto px-5 relative z-10">
                <h2 className="text-center text-[2.4rem] mb-[70px] after:content-[''] after:block after:w-[70px] after:h-[4px] after:bg-accent after:mx-auto after:mt-[16px] font-bold">
                    Selected Projects
                </h2>

                <div className="grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-[32px]">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className="glass rounded-xl overflow-hidden transition duration-300 hover:-translate-y-2 hover:border-accent hover:shadow-[0_15px_40px_rgba(0,229,255,0.25)] group"
                        >
                            <div className="overflow-hidden">
                                <img src={project.img} alt={project.title} className="w-full h-[200px] object-cover transition duration-500 group-hover:scale-110" />
                            </div>
                            <div className="p-[26px]">
                                <h3 className="text-accent mb-[10px] text-xl font-bold">{project.title}</h3>
                                <p className="text-text-muted text-[0.95rem] mb-[18px]">{project.desc}</p>
                                <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-accent font-semibold no-underline hover:underline">
                                    View Project →
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
