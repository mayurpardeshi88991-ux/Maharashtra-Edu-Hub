
function toggleMenu() {
    document.getElementById("navbar")
    .classList.toggle("active");
}

function searchSite() {
    const query = document
    .getElementById("searchBox")
    .value.trim().toLowerCase();

    if (!query) {
        alert("Please enter something to search!");
        return;
    }

    if (query.includes("news") ||
        query.includes("timetable") ||
        query.includes("result")) {
        window.location.href = "pages/news.html";
    }
    else if (query.includes("note")) {
        window.location.href = "pages/notes.html";
    }
    else if (query.includes("pyq") ||
             query.includes("paper")) {
        window.location.href = "pages/pyq.html";
    }
    else {
        alert("No matching section found!");
    }
}

// DIWALI POPUP - SAFE FIX
const diwaliPopup = document.getElementById("diwaliPopup");
const closeDiwali = document.getElementById("closeDiwali");

const expiryTime = new Date("2026-11-09T23:59:00+05:30").getTime();

if (diwaliPopup && Date.now() >= expiryTime) {
    diwaliPopup.style.display = "none";
}

if (closeDiwali && diwaliPopup) {
    closeDiwali.addEventListener("click", function () {
        diwaliPopup.style.display = "none";
    });
}
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/Mayur_shala/sw.js")
      .then(() => console.log("Mayur Shala Service Worker registered"))
      .catch((error) => console.error("Service Worker error:", error));
  });
}
