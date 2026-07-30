// 1. دالة تغيير المظهر (Dark Mode)
function changeTheme() {
    document.body.classList.toggle("dark-theme");
}

// 2. دالة عداد اللايكات
let likes = 0;

function giveLike() {
    likes = likes + 1;
    document.getElementById("like-number").textContent = likes;
}

// 3. دالة إظهار رسالة النجاح
function showMessage() {
    document.getElementById("form-alert").classList.remove("d-none");
}