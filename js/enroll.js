const select = document.getElementById("courseSelect");

/* Load courses from courses.json */
fetch("data/courses.json")
  .then(response => response.json())
  .then(courses => {
    courses.forEach(course => {
      const option = document.createElement("option");
      option.value = course.title;
      option.textContent = course.title;
      select.appendChild(option);
    });
  })
  .catch(error => {
    console.error("Error loading courses:", error);
  });

/* Form submit */
document.getElementById("enrollForm").addEventListener("submit", e => {
  e.preventDefault();

  document.getElementById("msg").textContent =
    "You are enrolled now ";
});
