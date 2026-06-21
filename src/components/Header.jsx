export default function Header() {
    return (
        <div className="w-11/12 max-w-3xl text-center mx-auto h-screen flex flex-col items-center justify-center gap-4">
            <img src="./venkata_dileep.png" alt="Gade Venkata Dileep Kumar Reddy" className="rounded-full w-32 aspect-square object-cover" />
            <h3 className="flex items-end gap-2 text-xl md:text-2xl mb-3 font-Ovo">
                Hi! I&apos;m Gade Venkata Dileep Kumar Reddy
                <img src="./assets/hand-icon.png" alt="" className="w-6 mb-1" />
            </h3>
            <h1 className="text-3xl sm:text-6xl lg:text-[66px] font-Ovo">Computer Science student & Full Stack enthusiast.</h1>
            <p className="max-w-2xl mx-auto font-Ovo">Motivated Computer Science Engineering student from Andhra Pradesh, India, seeking entry-level opportunities to apply skills in programming, problem solving, and web development.</p>

            <div className="flex flex-col sm:flex-row items-center gap-4 mt-4">
                <a href="https://www.linkedin.com/in/venkata-dileep-116bb2309/" target="_blank" rel="noopener noreferrer"
                    className="px-10 py-2.5 border rounded-full bg-gradient-to-r from-[#b820e6] to-[#da7d20] text-white flex items-center gap-2 dark:border-transparent">
                    contact me <img src="./assets/right-arrow-white.png" alt="" className="w-4" />
                </a>

                <a href="https://drive.google.com/uc?export=download&id=1-HSXnL1npKwyx_aTwDKmIBtGy2Gl5rEw" target="_blank" rel="noopener noreferrer"
                    className="px-10 py-2.5 rounded-full border border-gray-300 dark:border-white/25 hover:bg-slate-100/70 dark:hover:bg-darkHover flex items-center gap-2 bg-white dark:bg-transparent dark:text-white">
                    my resume <img src="./assets/download-icon.png" alt="" className="w-4 dark:invert" />
                </a>
            </div>
        </div>
    )
}