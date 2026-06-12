// 1. Fetch the Header
fetch("/modules/header.html")
  .then(res => res.text())
  .then(data => {
    document.getElementById("header").innerHTML = data;

    const links = document.querySelectorAll("nav a");
    const current = window.location.pathname;

    links.forEach(link => {
      if (link.getAttribute("href") === current) {
        link.classList.add("active");
      }
    });
  });

// 2. Fetch the Auth Modal and inject it at the bottom of the page
fetch("/modules/auth_modal.html")
  .then(res => res.text())
  .then(data => {
    document.body.insertAdjacentHTML('beforeend', data);
  });

// 3. Fetch the Footer
fetch("/modules/footer.html")
  .then(res => {
    if (!res.ok) throw new Error("Footer not found");
    return res.text();
  })
  .then(data => {
    const footerContainer = document.getElementById("footer-container");
    if (footerContainer) {
      footerContainer.innerHTML = data;
    }
  })
  .catch(err => console.error("Error loading footer:", err));