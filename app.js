let tokenInput = document.querySelector(".token input");
let repoNameInput = document.querySelector(".name input");
let descriptionInput = document.querySelector(".description input");
let btn = document.getElementById("btn");

let result = document.createElement("div");
result.classList.add("result");
document.body.append(result);
result.style.marginTop = "20px";
result.style.fontSize = "2rem";

async function createRepo() {
    const repoData = repoNameInput.value;
    const token = tokenInput.value;
    const description = descriptionInput.value;

    try {
        if (repoData === "" || token === "") {
            result.innerText = "Please fill in all the fields.";
            return;
        }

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
                is_template: true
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
}

btn.addEventListener("click", createRepo);