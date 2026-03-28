let tokenInput = document.querySelector(".token input");
let repoNameInput = document.querySelector(".name input");
let descriptionInput = document.querySelector(".description input");
let CreateBtn = document.getElementById("Create-btn");
let SaveBtn = document.getElementById("Save-btn");

let result = document.getElementById("result");
result.style.marginTop = "20px";
result.style.fontSize = "2rem";

let existingToken = localStorage.getItem("github_token");
if (existingToken) {
    document.querySelector(".token").style.display = "none";
}

document.querySelector("form").addEventListener("submit", (e) => {
    e.preventDefault();
});

SaveBtn.addEventListener("click", () => {
    const Token = tokenInput.value;
    localStorage.setItem("github_token", Token);
    alert("Token saved successfully!");

    document.querySelector(".token").style.display = "none";
})

async function createRepo() {
    const repoData = repoNameInput.value;
    const description = descriptionInput.value;
    let token = localStorage.getItem("github_token");

     if (!token) {
        alert("No token found! Please save token first.");
        return;
    }

    try {
        if (!repoData || !description) {
            result.innerText = "Please fill in all the fields.";
            return;
        }

        result.innerText = "Creating repository...";
        result.style.color = "black";

        CreateBtn.disabled = true;

        const response = await fetch("https://api.github.com/user/repos", {
            method: "POST", // 🔥 must be uppercase
            headers: {
                "Accept": "application/vnd.github+json",
                "Authorization": `Bearer ${token}`, // 🔥 use Bearer
                "X-GitHub-Api-Version": "2026-03-10",
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: repoData,
                description: description,
                private: false,
            })
        });

        const data = await response.json();
        console.log(data);

        if (response.ok) {
            result.innerText = "✅ Repository created successfully!";
            result.style.color = "green";
        } else {
            result.innerText = `❌ Error: ${data.message}`;
            result.style.color = "red";
        }

    } catch (error) {
        console.error("Error creating repository:", error);
        result.innerText = "An error occurred while creating the repository.";
        result.style.color = "red";
    }

    CreateBtn.disabled = false;
}


CreateBtn.addEventListener("click", createRepo);