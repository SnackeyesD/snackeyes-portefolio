const CV_FILES = [
  { lang: 'FR', pdf: '/CV-SAYI-Gloire-FullStack-FR.pdf', docx: '/CV-SAYI-Gloire-FullStack-FR.docx' },
  { lang: 'EN', pdf: '/CV-SAYI-Gloire-FullStack-EN.pdf', docx: '/CV-SAYI-Gloire-FullStack-EN.docx' },
]

/** Téléchargement du CV en PDF (ATS-friendly) et Word. */
export function CvDownload({ className = '' }: { className?: string }) {
  return (
    <div className={`cv ${className}`.trim()}>
      {CV_FILES.map((f) => (
        <span className="cv__item" key={f.lang}>
          <a className="cv__link" href={f.pdf} download data-cursor="CV">
            CV {f.lang} <span aria-hidden>↓</span>
          </a>
          <a className="cv__alt mono" href={f.docx} download aria-label={`CV ${f.lang} au format Word`}>
            Word
          </a>
        </span>
      ))}
    </div>
  )
}
