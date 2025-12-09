// -------- SAMPLE DATA (replace API later) ----------
const projects = [
    {
        img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2",
        name: "Consultation",
        des: "Project Name, Location"
    },
    {
        img: "https://images.unsplash.com/photo-1570129477492-45c003edd2be",
        name: "Design",
        des: "Project Name, Location"
    }
];

const clients = [
    {
        img: "https://randomuser.me/api/portraits/men/41.jpg",
        name: "Rovahn Smith",
        role: "CEO",
        des: "Lorem ipsum dolor sit amet..."
    },
    {
        img: "https://randomuser.me/api/portraits/women/65.jpg",
        name: "Shivani Kayek",
        role: "Brand Designer",
        des: "Lorem ipsum dolor sit amet..."
    }
];

// -------- LOAD PROJECTS --------
window.onload = () => {
    let projectContainer = document.getElementById("project-list");

    projects.forEach(p => {
        projectContainer.innerHTML += `
        <div class="project-card">
            <img src="${p.img}" alt="">
            <div class="content">
                <h3>${p.name}</h3>
                <p>${p.des}</p>
                <a class="read-btn" href="#">Read More</a>
            </div>
        </div>`;
    });

    let clientContainer = document.getElementById("client-list");

    clients.forEach(c => {
        clientContainer.innerHTML += `
        <div class="client-card">
            <img src="${c.img}">
            <p>${c.des}</p>
            <h4>${c.name}</h4>
            <span>${c.role}</span>
        </div>`;
    });
};

// -------- NEWSLETTER FUNCTION ----------
function subscribe(){
    const email = document.getElementById("sub-email").value;
    if(email === "") return alert("Enter email!");

    alert("Subscribed Successfully!");
}
