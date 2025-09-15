let directory = document.getElementById("directory");
getData();

function getData() {
  fetch("directory.json")
    .then((res) => res.json())
    .then((data) => processData(data))
    .catch((error) => console.log(`Error - ${error}`));
}



function processData(data) {
  let dirList = "";
  for (let i = 0; i < data.length; i++) {
    dirList += `<p class='entry'>${data[i]["name"]} (  
        ${data[i]["type"]} ) : ${data[i]["number"]}</p>`;
  }
  directory.innerHTML = dirList;
}
