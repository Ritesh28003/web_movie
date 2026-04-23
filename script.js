const API_KEY = "f88fee0f";

// 🔍 Search
async function searchMovies() {
  const query = document.getElementById("searchInput").value.trim();

  if (!query) return;

  try {
    const res = await fetch(`https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`);
    const data = await res.json();

    if (data.Response === "False") {
      document.getElementById("moviesContainer").innerHTML = "<h4>No movies found</h4>";
      return;
    }

    displayMovies(data.Search);

  } catch {
    alert("Error fetching data");
  }
}

// 🎬 Cards
function displayMovies(movies) {
  const container = document.getElementById("moviesContainer");
  container.innerHTML = "";

  movies.forEach(movie => {
    const poster = movie.Poster !== "N/A"
      ? movie.Poster
      : "https://via.placeholder.com/300x400";

    container.innerHTML += `
      <div class="col-md-3 mb-4">
        <div class="card shadow" onclick="getMovieDetails('${movie.imdbID}')">
          <img src="${poster}" class="card-img-top">
          <div class="card-body text-center">
            <h6>${movie.Title}</h6>
            <p>${movie.Year}</p>
          </div>
        </div>
      </div>
    `;
  });
}

// 📊 Details
async function getMovieDetails(id) {
  try {
    const res = await fetch(`https://www.omdbapi.com/?i=${id}&apikey=${API_KEY}`);
    const movie = await res.json();
    showModal(movie);
  } catch {
    alert("Error fetching details");
  }
}

// 🎥 Modal
function showModal(movie) {
  const trailerQuery = movie.Title + " trailer";

  document.getElementById("modalContent").innerHTML = `
    <div class="row g-4 align-items-center">

      <div class="col-md-4 text-center">
        <img src="${movie.Poster}" class="img-fluid rounded">

        <div class="mt-3 d-grid gap-2">
          <button class="btn btn-success" onclick="watchTrailer('${trailerQuery}')">
            ▶ Watch Trailer
          </button>
          <button class="btn btn-warning" onclick="addToFav('${movie.Title}')">
            ⭐ Add to Favorites
          </button>
        </div>
      </div>

      <div class="col-md-8 text-white">
        <h2>${movie.Title}</h2>
        <p><b>Year:</b> ${movie.Year}</p>
        <p><b>Genre:</b> ${movie.Genre}</p>
        <p><b>IMDB:</b> ⭐ ${movie.imdbRating}</p>
        <p>${movie.Plot}</p>
      </div>

    </div>
  `;

  new bootstrap.Modal(document.getElementById("movieModal")).show();
}

// ▶ Trailer
function watchTrailer(query) {
  window.open(`https://www.youtube.com/results?search_query=${query}`, "_blank");
}

// ⭐ Add Favorite (NO DUPLICATES)
function addToFav(title) {
  let favs = JSON.parse(localStorage.getItem("favorites")) || [];

  if (!favs.includes(title)) {
    favs.push(title);
    localStorage.setItem("favorites", JSON.stringify(favs));
    alert("Added to Favorites ⭐");
  } else {
    alert("Already in Favorites ⚠️");
  }
}

// ⭐ Show Favorites in Modal
function showFavorites() {
  let favs = JSON.parse(localStorage.getItem("favorites")) || [];

  let content = "";

  if (favs.length === 0) {
    content = "<p>No favorites yet</p>";
  } else {
    favs.forEach((movie, index) => {
      content += `
        <div class="d-flex justify-content-between align-items-center mb-2">
          <span>${movie}</span>
          <button class="btn btn-danger btn-sm" onclick="removeFav(${index})">
            ❌
          </button>
        </div>
      `;
    });
  }

  document.getElementById("favContent").innerHTML = content;

  new bootstrap.Modal(document.getElementById("favModal")).show();
}

// ❌ Remove Favorite
function removeFav(index) {
  let favs = JSON.parse(localStorage.getItem("favorites")) || [];

  favs.splice(index, 1);

  localStorage.setItem("favorites", JSON.stringify(favs));

  showFavorites(); // refresh
}