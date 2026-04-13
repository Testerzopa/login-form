const password = document.getElementById("password"); //เชิ่อม input password
const checkbox = document.getElementById("showpass"); //เชื่อม checkbox

//click checkbox เพิ่มสลับระหว่าง "text" กับ password
checkbox.addEventListener("click", function() {
    password.type = checkbox.checked ? "text" : "password";
})
//checkbox.checked checked เป็น property
//เกี่ยวกับ password.type checked เป็นการเช็คว่าติ๊กหรือยังจะได้เลือก "text" ถ้าไม่ติ๊กก็ใช้ "password" เหมือนเดิม

