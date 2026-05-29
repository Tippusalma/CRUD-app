console.log("SCRIPT WORKING");

const postsContainer = document.getElementById("posts");


// ADD POST
function addPost() {

    const input = document.getElementById("title");

    const title = input.value;

    if (title === "") {
        alert("Enter title");
        return;
    }

    const div = document.createElement("div");

    div.innerHTML = `
        <h3>${title}</h3>

        <button onclick="updatePost(this)">
            Update
        </button>

        <button onclick="deletePost(this)">
            Delete
        </button>
    `;

    div.style.border = "1px solid black";
    div.style.padding = "10px";
    div.style.marginTop = "10px";

    postsContainer.prepend(div);

    input.value = "";
}


// UPDATE POST
function updatePost(button) {

    const newTitle = prompt("Enter new title");

    if (newTitle === null || newTitle === "") {
        return;
    }

    const postDiv = button.parentElement;

    postDiv.querySelector("h3").innerText = newTitle;

    alert("Post Updated");
}


// DELETE POST
function deletePost(button) {

    const postDiv = button.parentElement;

    postDiv.remove();

    alert("Post Deleted");
}