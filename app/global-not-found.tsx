import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://bishoftu.gov.et"),
  title: "Page not found | Bishoftu City Administration",
  description:
    "The page you are looking for could not be found. Choose a language to continue.",
  robots: { index: false, follow: false },
};

const messages = {
  en: {
    title: "Page not found",
    body: "The page you are looking for does not exist or has moved.",
    choose: "Choose a language to continue.",
  },
  am: {
    title: "ገጹ አልተገኘም",
    body: "የፈለጉት ገጽ የለም ወይም ተዛውሯል።",
    choose: "ለመቀጠል ቋንቋ ይምረጡ።",
  },
  om: {
    title: "Fuulli hin argamne",
    body: "Fuulli barbaaddan hin jiru ykn jijjiirameera.",
    choose: "Itti fufuuf afaan filadhaa.",
  },
} as const;

const languageLinks = [
  { locale: "en", label: "English", home: "/en" },
  { locale: "am", label: "አማርኛ", home: "/am" },
  { locale: "om", label: "Afaan Oromoo", home: "/om" },
];

// Runs during parsing: picks the language from the URL and updates <html lang>.
const langScript = `(function(){try{var l=(location.pathname.split("/")[1]||"en").toLowerCase();if(!["en","am","om"].includes(l))l="en";document.documentElement.lang=l;var els=document.querySelectorAll("[data-nf-locale]");for(var i=0;i<els.length;i++){els[i].hidden=els[i].getAttribute("data-nf-locale")!==l;}}catch(e){}})();`;

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-background text-text">
        <main className="flex-1 grid place-items-center px-6 py-24">
          <div className="max-w-xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary">
              Bishoftu City Administration
            </p>
            <p className="text-6xl md:text-8xl font-heading font-bold text-primary my-6">
              404
            </p>

            {Object.entries(messages).map(([locale, message]) => (
              <div key={locale} data-nf-locale={locale} hidden={locale !== "en"}>
                <h1 className="text-2xl font-heading font-semibold text-text mb-2">
                  {message.title}
                </h1>
                <p className="text-lg text-text-secondary">
                  {message.body}
                  <br />
                  {message.choose}
                </p>
              </div>
            ))}

            <nav aria-label="Languages" className="flex flex-wrap justify-center gap-3 mt-10">
              {languageLinks.map(({ locale, label, home }) => (
                <a key={locale} href={home} className="btn btn-primary" hrefLang={locale}>
                  {label}
                </a>
              ))}
            </nav>
          </div>
        </main>
        <script dangerouslySetInnerHTML={{ __html: langScript }} />
      </body>
    </html>
  );
}
