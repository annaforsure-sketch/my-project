function loadCourses(callback) {
  fetch("data/courses.json")
    .then(res => res.json())
    .then(data => callback(data))
    .catch(err => console.error("Data error:", err));
}
