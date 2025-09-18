const categories = {
  "github.com": "Productive",
  "stackoverflow.com": "Productive",
  "leetcode.com": "Productive",
  "youtube.com": "Unproductive",
  "facebook.com": "Unproductive",
  "instagram.com": "Unproductive"
};

chrome.storage.local.get(null, (data) => {
  const tbody = document.getElementById("data");
  Object.entries(data).forEach(([domain, time]) => {
    const row = document.createElement("tr");
    const category = categories[domain] || "Neutral";
    row.innerHTML = `<td>${domain}</td><td>${time}</td><td>${category}</td>`;
    tbody.appendChild(row);
  });
});
