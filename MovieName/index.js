const input = document.getElementById("movieInput");
const button = document.getElementById("searchBtn");
const message = document.getElementById("message");
const result = document.getElementById("result");

let movies = [];

// Load the JSON file once when the page opens
async function loadMovies() {
  try {
    const res = await fetch("movies.json");
    movies = await res.json();
    message.textContent = `${movies.length} movies loaded. Try searching "Inception".`;
  } catch (err) {
    message.textContent =
      "Could not load movies.json. Run the page with a local server (Live Server).";
    message.className = "error";
  }
}

function searchMovie() {
  const query = input.value.trim().toLowerCase();

  if (!query) {
    message.textContent = "Please enter a movie name";
    message.className = "error";
    result.innerHTML = "";
    return;
  }

  // Partial match: "dark" finds "The Dark Knight"
  const found = movies.filter((m) => m.title.toLowerCase().includes(query));

  if (found.length === 0) {
    message.textContent = "Movie not found!";
    message.className = "error";
    result.innerHTML = "";
    return;
  }

  message.textContent = `${found.length} result(s) found`;
  message.className = "";
  showMovies(found);
}

function showMovies(list) {
  result.innerHTML = list
    .map(
      (m) => `
      <div class="card">
        <h2>${m.title} (${m.year})</h2>
        <p><b>⭐ Rating:</b> ${m.rating}</p>
        <p><b>Genre:</b> ${m.genre}</p>
        <p><b>Runtime:</b> ${m.runtime}</p>
        <p><b>Director:</b> ${m.director}</p>
        <p><b>Actors:</b> ${m.actors}</p>
        <p><b>Language:</b> ${m.language}</p>
        <p><b>Plot:</b> ${m.plot}</p>
      </div>
    `
    )
    .join("");
}

button.addEventListener("click", searchMovie);
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") searchMovie();
});

loadMovies();