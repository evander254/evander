export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="py-[30px] text-center border-t border-accent/10 text-text-muted text-[0.9rem]">
            <div className="max-w-[1200px] mx-auto px-5">
                <p>&copy; {currentYear} James Agwaro Olambo</p>
                <p>Software Engineer • Web Developer</p>
            </div>
        </footer>
    );
}
