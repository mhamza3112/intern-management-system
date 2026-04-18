const API = "http://localhost:5000/interns";

/* ======================
   LOAD DATA
====================== */
async function loadInterns() {
    const res = await fetch(API);
    const data = await res.json();

    document.getElementById("table").innerHTML = data.map(i => `
        <tr>
            <td>${i.name || ""}</td>
            <td>${i.email || ""}</td>
            <td>${i.department || ""}</td>
            <td>${i.task || ""}</td>
            <td>${i.status || ""}</td>
            <td>${i.feedback || ""}</td>
            <td>
                <button onclick="deleteIntern('${i._id}')">Delete</button>
            </td>
        </tr>
    `).join("");
}

/* ======================
   ADD INTERN (FIXED)
====================== */
async function addIntern() {

    const data = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        department: document.getElementById("department").value.trim(),
        task: document.getElementById("task").value.trim(),
        status: document.getElementById("status").value,
        feedback: document.getElementById("feedback").value.trim()
    };

    await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });

    loadInterns();
}

/* ======================
   DELETE
====================== */
async function deleteIntern(id) {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    loadInterns();
}

/* ======================
   INIT
====================== */
loadInterns();