<!DOCTYPE html>
<html>
<head>
    <title>LocalStorage</title>
</head>
<body>

<h2>LocalStorage Example</h2>

<input type="text" id="name" placeholder="Enter your name">
<button onclick="saveData()">Save</button>
<button onclick="getData()">Get</button>

<p id="result"></p>

<script>
function saveData() {
    let name = document.getElementById("name").value;
    localStorage.setItem("username", name);
    alert("Data Saved in LocalStorage");
}

function getData() {
    let savedName = localStorage.getItem("username");
    document.getElementById("result").innerHTML = "Stored Name: " + savedName;
}
</script>

</body>
</html>