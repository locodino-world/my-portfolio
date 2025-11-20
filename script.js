const form = document.getElementById("contact-form");
const responseDiv = document.getElementById("response");

form.addEventListener("submit", (e) => {
	e.preventDefault();
	const name = document.getElementById("name").value;
	const email = document.getElementById("email").value;
	const address = document.getElementById("address").value;
	const message = document.getElementById("message").value;
	
	fetch("(olamilekanolatoke@gmail.com)", {
		method: "POST",
		headers: {
			"Content-Type": "application/json"
		},
		body: JSON.stringify({
			name,
			email,
			address,
			message 
		})
	})
	.then((res) => res.text()) 
	.then((response) => {
		responseDiv.innerHTML = response;
	})
	.catch((error) => {
		responseDiv.innerHTML = "Error sending message: " + error.message;
	});
});



