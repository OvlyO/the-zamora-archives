
document.addEventListener("DOMContentLoaded", function () {

  // MOBILE NAVIGATION
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".navigation");

  if (menuButton && navigation) {

    menuButton.addEventListener("click", function () {
      const isOpen = navigation.classList.toggle("is-open");

      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );
    });

    navigation.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navigation.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation");
      });
    });
  }


  // BIOGRAPHY SEARCH
  const searchInput = document.getElementById("personSearch");

  if (searchInput) {

    const people = document.querySelectorAll("[data-search]");
    const noResults = document.getElementById("noResults");

    function filterPeople(query) {
      let matches = 0;

      people.forEach(function (person) {
        const searchableText =
          (person.innerText + " " + (person.dataset.search || ""))
            .toLowerCase();

        const found = searchableText.includes(query);

        person.style.display = found ? "" : "none";

        if (found) {
          matches++;
        }
      });

      if (noResults) {
        noResults.style.display = matches === 0 ? "block" : "none";
      }
    }

    searchInput.addEventListener("input", function () {
      filterPeople(this.value.toLowerCase().trim());
    });

    // READ SEARCH FROM HOME PAGE
    const urlParams = new URLSearchParams(window.location.search);
    const initialQuery = urlParams.get("q");

    if (initialQuery) {
      searchInput.value = initialQuery;
      filterPeople(initialQuery.toLowerCase().trim());
    }
  }

});
