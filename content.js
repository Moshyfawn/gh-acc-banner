(() => {
  if (document.getElementById("gh-account-banner")) return;

  function getUsername() {
    const metaUser = document.querySelector('meta[name="user-login"]');
    if (metaUser?.content) return metaUser.content;

    return null;
  }

  const username = getUsername();

  if (!username) return;

  const banner = document.createElement("div");
  banner.id = "gh-account-banner";
  banner.innerHTML = `<span class="gh-account-banner-text">@${username}</span>`;

  document.body.prepend(banner);

  document.body.style.paddingTop = "24px";
})();
