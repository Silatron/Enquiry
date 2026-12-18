/* The Enquiry: connects the game to Claude through this site's own server.
   On claude.ai the page got Claude from the artifact. Here, interviews go to /api/sample,
   which holds the API key. The key is never in the browser.
   Voice and listening use the phone's own speech, which the game already falls back to. */
(() => {
  if (window.claude) return; // already inside a host that provides Claude
  const CODE_KEY = "enquiry-access-code";
  const getCode = () => { try { return localStorage.getItem(CODE_KEY) || ""; } catch (e) { return ""; } };
  const setCode = c => { try { localStorage.setItem(CODE_KEY, c); } catch (e) {} };

  async function post(prompt) {
    const r = await fetch("/api/sample", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, code: getCode() })
    });
    let data = null; try { data = await r.json(); } catch (e) {}
    return { status: r.status, data };
  }

  const sample = {
    async json(prompt) {
      let { status, data } = await post(prompt);
      if (status === 401) {
        const c = window.prompt("Enter the test access code to play the interviews:");
        if (!c) throw new Error("No access code");
        setCode(c.trim());
        ({ status, data } = await post(prompt));
        if (status === 401) { setCode(""); throw new Error("Wrong access code"); }
      }
      if (status !== 200 || !data || !data.json) throw new Error((data && data.error) || ("Server error " + status));
      return data.json;
    }
  };

  window.claude = {
    use(name) { return Promise.resolve(name === "sample" ? sample : null); }
  };
})();
