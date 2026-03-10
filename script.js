// Splash screen control

window.onload = function() {

    setTimeout(function() {

        document.getElementById("splash").style.display = "none";
        document.getElementById("home").style.display = "block";

    }, 3000); // 3 seconds splash screen


    // 3D Slider Auto Rotation

    const slider = document.querySelector(".slider");

    if (slider) {
        setInterval(function() {
            slider.appendChild(slider.firstElementChild);
        }, 3000);
    }

};
fetch("/analyzeURL", {
    method: "POST",
    body: url
})



// URL Analysis Function

function analyzeURL() {

    let url = document.getElementById("urlInput").value.trim();

    if (url === "") {
        document.getElementById("result").innerHTML =
            "<span style='color:orange'>Please enter a URL first.</span>";
        return;
    }

    let phishingScore = 0;
    let reasons = [];
    let siteType = "General Website";


    /* HTTPS check */

    if (!url.startsWith("https://")) {
        phishingScore += 30;
        reasons.push("Website does not use HTTPS (not secure)");
    }


    /* Domain check */

    if (!(url.includes(".com") || url.includes(".org") || url.includes(".net"))) {
        phishingScore += 20;
        reasons.push("Website does not contain a common domain (.com/.org/.net)");
    }


    /* Suspicious symbol */

    if (url.includes("@")) {
        phishingScore += 20;
        reasons.push("Contains '@' symbol which hides the real URL");
        document.getElementById("riskLevel").style.width = phishingScore + "%";
    }


    /* Long URL */

    if (url.length > 70) {
        phishingScore += 10;
        reasons.push("URL is unusually long");
    }


    /* Suspicious keywords */

    if (url.includes("login") || url.includes("verify") || url.includes("update")) {
        phishingScore += 10;
        reasons.push("Suspicious keywords detected in URL");
    }


    /* Extract domain */

    let siteName = "Unknown";

    try {
        siteName = new URL(url).hostname;
    } catch {
        phishingScore = 100;
        reasons.push("Invalid URL format");
    }


    /* Detect website type */

    if (url.includes("amazon") || url.includes("shop") || url.includes("flipkart") || url.includes("meesho")) {
        siteType = "E-commerce Website";
    } else if (url.includes("bank") || url.includes("pay") || url.includes("paypal")) {
        siteType = "Financial Website";
    } else if (url.includes("facebook") || url.includes("instagram") || url.includes("twitter")) {
        siteType = "Social Media Website";
    } else if (url.includes(".edu")) {
        siteType = "Educational Website";
    }


    /* Determine result */

    let status = "";

    if (phishingScore >= 50) {
        status = `<h3 style="color:red">⚠ Fake / Phishing Website</h3>`;
    } else {
        status = `<h3 style="color:lightgreen">✅ Likely Safe Website</h3>`;
    }


    /* If safe show positive reasons */

    if (reasons.length === 0) {
        reasons.push("HTTPS secure connection detected");
        reasons.push("Valid domain structure detected");
        reasons.push("No suspicious characters found");
    }


    /* Display result */

    let output = `
${status}

<b>Website Name:</b> ${siteName}<br>
<b>Website Type:</b> ${siteType}<br><br>

<b>Phishing Probability:</b> ${phishingScore}%<br><br>

<b>Analysis Details:</b><br>
• ${reasons.join("<br>• ")}
`;

    document.getElementById("result").innerHTML = output;

}