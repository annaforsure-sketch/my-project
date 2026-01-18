const xhr = new XMLHttpRequest();
xhr.open("GET", "data/courses.json");

xhr.onload = function () {
  if (xhr.status === 200) {
    const courses = JSON.parse(xhr.responseText);
    console.log("XHR Data:", courses);
  }
};

xhr.send();
