<!DOCTYPE html>
<html>
<head>
    <title>SessionStorage </title>
</head>
<body>

<h2>SessionStorage Example</h2>

<input type="text" id="email" placeholder="Enter your email">
<button onclick="saveSession()">Save</button>
<button onclick="getSession()">Get</button>

<p id="output"></p>

<script>
function saveSession() {
    let email = document.getElementById("email").value;
    sessionStorage.setItem("userEmail", email);
    alert("Data Saved in SessionStorage");
}

function getSession() {
    let savedEmail = sessionStorage.getItem("userEmail");
    document.getElementById("output").innerHTML = "Stored Email: " + savedEmail;
}
</script>

</body>
</html>