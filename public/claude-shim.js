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

  // with no Claude (no credit left, no access code, offline=1 in the link), the on-phone matcher answers instead
  let offline = /[?&]offline=1/.test(location.search); try { if (sessionStorage.getItem("enquiry-offline")) offline = true; } catch (e) {}
  const goOffline = why => { if (!offline) { offline = true; try { sessionStorage.setItem("enquiry-offline", why || "1"); } catch (e) {} } };
  const sample = {
    async json(prompt) {
      if (offline && window.ENQ_OFFLINE) return window.ENQ_OFFLINE.json(prompt);
      try { return await online(prompt); }
      catch (e) { if (!window.ENQ_OFFLINE) throw e; goOffline(String(e && e.message || e)); return window.ENQ_OFFLINE.json(prompt); }
    }
  };
  async function online(prompt) {
    {
      let { status, data } = await post(prompt);
      if (status === 401) {
        const c = window.prompt("Enter the test access code to play the interviews with Claude, or press Cancel to play without it:");
        if (!c) throw new Error("No access code");
        setCode(c.trim());
        ({ status, data } = await post(prompt));
        if (status === 401) { setCode(""); throw new Error("Wrong access code"); }
      }
      if (status !== 200 || !data || !data.json) throw new Error((data && data.error) || ("Server error " + status));
      return data.json;
    }
  }

  window.claude = {
    use(name) { return Promise.resolve(name === "sample" ? sample : null); }
  };
})();
