import { useEffect } from "react";
import { atom, useAtom } from "jotai";
import { copy, projects, siteConfig } from "../data/portfolio";

export const pageAtom = atom(0);
export const languageAtom = atom("ar");
export const pages = projects.map((project, index) => ({
  front: index === 0 ? { type: "cover" } : { type: "details", project: projects[index - 1] },
  back: { type: "image", project },
}));
pages.push({ front: { type: "details", project: projects.at(-1) }, back: { type: "back" } });

export const UI = () => {
  const [page, setPage] = useAtom(pageAtom);
  const [language, setLanguage] = useAtom(languageAtom);
  const t = copy[language];
  const isArabic = language === "ar";
  const currentProject = page > 0 && page <= projects.length ? projects[page - 1] : null;

  useEffect(() => {
    if (page === 0) return;
    const audio = new Audio("/audios/page-flip-01a.mp3");
    audio.volume = 0.35;
    audio.play().catch(() => {});
  }, [page]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isArabic ? "rtl" : "ltr";
  }, [language, isArabic]);

  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappMessage[language])}`;

  return (
    <>
      <main className="pointer-events-none select-none z-10 fixed inset-0 flex justify-between flex-col p-4 md:p-8">
        <header className="flex items-start justify-between gap-4">
          <button className="brand pointer-events-auto text-start" onClick={() => setPage(0)} aria-label={t.cover}>
            <span className="brand-mark">CS</span>
            <span><strong>{siteConfig.name[language]}</strong><small>{siteConfig.role[language]}</small></span>
          </button>
          <button className="glass-button pointer-events-auto" onClick={() => setLanguage(isArabic ? "en" : "ar")}>
            {t.language}
          </button>
        </header>

        <p className="hint hidden md:block">{t.hint}</p>

        <div className="w-full pointer-events-auto flex flex-col items-center gap-3">
          <nav className="page-nav" aria-label={t.project}>
            {[...pages].map((_, index) => (
              <button
                key={index}
                className={index === page ? "active" : ""}
                onClick={() => setPage(index)}
                aria-label={index === 0 ? t.cover : `${t.project} ${index}`}
              >
                {index === 0 ? t.cover : String(index).padStart(2, "0")}
              </button>
            ))}
            <button
              className={page === pages.length ? "active" : ""}
              onClick={() => setPage(pages.length)}
            >
              {t.backCover}
            </button>
          </nav>
          {currentProject && currentProject.url !== "#" && (
            <a className="project-link" href={currentProject.url} target="_blank" rel="noreferrer">{t.viewProject}</a>
          )}
          <a className="whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer">{t.whatsapp}</a>
        </div>
      </main>

      <div className="ambient-title" aria-hidden="true">
        {isArabic ? "أفكار تتحول إلى تجارب" : "Ideas become experiences"}
      </div>
    </>
  );
};
