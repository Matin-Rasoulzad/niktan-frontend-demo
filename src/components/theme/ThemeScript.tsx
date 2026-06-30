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

  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}

