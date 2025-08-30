

const API_URL = "https://dog.ceo/api/breeds/list/all";


const letter = process.argv[2] ? process.argv[2].toLowerCase() : "b";

async function fetchBreeds() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("Failed to fetch API");
    const data = await response.json();
    return data.message;
  } catch (err) {
    console.error("❌ Error fetching breeds:", err.message);
    process.exit(1);
  }
}

function filterBreeds(breeds, letter) {
  const results = [];
  Object.keys(breeds).forEach((breed) => {
    if (breed.startsWith(letter)) {
      const subBreeds = breeds[breed];
      if (subBreeds.length > 0) {
        subBreeds.forEach((sub) => {
          results.push(`${breed} (sub-breeds: ${sub})`);
        });
      } else {
        results.push(breed);
      }
    }
  });
  return results.sort();
}

(async () => {
  const breeds = await fetchBreeds();
  const filtered = filterBreeds(breeds, letter);

  if (filtered.length === 0) {
    console.log(`No breeds found starting with '${letter}'.`);
  } else {
    filtered.forEach((breed, i) => {
      console.log(`${i + 1}. ${breed}`);
    });
  }
})();
