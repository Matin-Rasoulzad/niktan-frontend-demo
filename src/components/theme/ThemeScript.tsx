import Script from "next/script";

export function ThemeScript() {
  const code = `
    (() => {
      try {
        const stored = localStorage.getItem("niktan-theme");
        document.documentElement.dataset.theme = stored === "dark" ? "dark" : "light";
      } catch {
        document.documentElement.dataset.theme = "light";
      }
    })();
  `;

  return (
    <Script
      id="niktan-theme-script"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{ __html: code }}
    />
  );
}
