// ================= نظام إدارة الجلسة والصلاحيات الفعلي =================
document.addEventListener("DOMContentLoaded", () => {
  const currentUser = JSON.parse(localStorage.getItem('user'));
  const authSection = document.getElementById('authSection');

  if (currentUser && authSection) {
    if (currentUser.role === 'player') {
      authSection.innerHTML = `
        <span style="margin-left:15px; color:#22c55e; font-weight:600;">⚽ كابتن: ${currentUser.username}</span>
        <button onclick="logout()" class="btn-gradient" style="padding: 6px 15px; font-size:0.8rem; background:red;">خروج</button>
      `;
    } else if (currentUser.role === 'owner') {
      authSection.innerHTML = `
        <span style="margin-left:15px; color:#a3e635; font-weight:600;">🏢 صاحب الملعب: ${currentUser.username}</span>
        <button onclick="logout()" class="btn-gradient" style="padding: 6px 15px; font-size:0.8rem; background:red;">خروج</button>
      `;
      
      // تغيير أزرار الحجز لتعرض له لوحة التحكم والطلبات بدلاً من الحجز كلاعب
      const bookingButtons = document.querySelectorAll("a[href='booking.html']");
      bookingButtons.forEach(btn => {
        btn.innerText = "عرض وإدارة الحجوزات الواردة";
        btn.addEventListener('click', async (e) => {
          e.preventDefault();
          // استدعاء الحجوزات المباشرة من الباك إند وعرضها
          const res = await fetch('http://localhost:3000/api/bookings');
          const data = await res.json();
          alert(`إجمالي الحجوزات الحالية في ملاعبك بجد هي: ${data.length} حجز.\nتفقد الكونسول لرؤية التفاصيل كاملة!`);
          console.log("قائمة الحجوزات الواردة لأصحاب الملاعب:", data);
        });
      });
    }
  }
});

function logout() {
  localStorage.removeItem('user');
  window.location.reload();
}