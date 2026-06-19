fetch("https://jsonplaceholder.typicode.com/users")
  .then(function (response) {
    return response.json();
  })
  .then(function (data) {
    document.getElementById("loading").textContent = ""; // Clear the loading message
    for (let i = 0; i < data.length; i++) {
      let li = document.createElement("li");
      li.textContent = data[i].name;
      document.getElementById("list").appendChild(li);
    }
  })
  .catch(function (error) {
    document.getElementById("loading").textContent = "Gagal memuat data!";
  });
