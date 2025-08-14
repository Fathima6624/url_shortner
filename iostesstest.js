document.getElementById("shorten-form").addEventListener("submit", async function (e) {
    e.preventDefault();

    let longUrl = document.getElementById("long-url").value;
    let resultDiv = document.getElementById("result");
    let shortUrlEl = document.getElementById("short-url");

    try {
        // Replace this with your backend API endpoint
        let res = await fetch("/shorten", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ url: longUrl })
        });

        

        let data = await res.json();
        
        if (data.short_url) {
            shortUrlEl.textContent = data.short_url;
            shortUrlEl.href = data.short_url;
            resultDiv.classList.remove("hidden");
        } else {
            alert("Error: Could not shorten URL");
        }
    } catch (err) {
        console.error(err);
        alert("Server error");
    }
});

document.getElementById("copy-btn").addEventListener("click", function () {
    let shortUrl = document.getElementById("short-url").href;
    navigator.clipboard.writeText(shortUrl).then(() => {
        alert("Copied to clipboard!");
    });
});