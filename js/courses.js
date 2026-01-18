let courses = [];

loadCourses(data => {
  courses = data;
  renderCourses(courses);
});

function renderCourses(list) {
  const container = document.getElementById("courseList");
  container.innerHTML = "";

  list.forEach(course => {
    const card = document.createElement("div");

    card.className = `
      bg-white rounded-xl shadow-md p-6
      hover:shadow-xl transition
    `;

    card.innerHTML = `
      <h3 class="text-xl font-semibold text-indigo-600">
        ${course.title}
      </h3>
      <p class="text-gray-600 mt-2">
        Category: <span class="font-medium">${course.category}</span>
      </p>
      <p class="text-gray-600">
        Level: <span class="font-medium">${course.level}</span>
      </p>
    `;

    container.appendChild(card);
  });
}


document.getElementById("search").addEventListener("input", e => {
  const value = e.target.value.toLowerCase();
  renderCourses(courses.filter(c => c.title.toLowerCase().includes(value)));
});

document.getElementById("category").addEventListener("change", e => {
  const value = e.target.value;
  renderCourses(value === "All"
    ? courses
    : courses.filter(c => c.category === value)
  );
});

console.log("Request sent to server (courses.json)");

fetch("data/courses.json")
  .then(res => {
    console.log("Response received from server");
    return res.json();
  })
  .then(data => {
    console.log("Parsed JSON data:", data);
    courses = data;
    renderCourses(courses);
  });

  function loadCoursesXHR() {
  const xhr = new XMLHttpRequest();
  xhr.open("GET", "data/courses.json");

  xhr.onload = function () {
    if (xhr.status === 200) {
      const data = JSON.parse(xhr.responseText);
      renderCourses(data);
    }
  };

  xhr.send();
}

// Uncomment this to use XHR instead of fetch
// loadCoursesXHR();
const filteredCourses = courses
  .filter(course => course.category === selectedCategory)
  .map(({ title, level }) => ({ title, level }));
