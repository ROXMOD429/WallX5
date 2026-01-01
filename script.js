const gallery = document.getElementById("gallery");

// أنواع الصور
const categories = [
  {name:"PUBG", url:"https://source.unsplash.com/600x400/?gaming,pubg"},
  {name:"Nature", url:"https://source.unsplash.com/600x400/?nature"},
  {name:"Animals", url:"https://source.unsplash.com/600x400/?animals"},
  {name:"City", url:"https://source.unsplash.com/600x400/?city"}
];

// توليد 500 بطاقة
for(let i=1; i<=500; i++){
  const cat = categories[i % categories.length]; // يكرر الأنواع
  const card = document.createElement("div");
  card.className = "card";

  // رابط الصورة أونلاين + Seed عشان كل صورة مختلفة
  const imgUrl = `${cat.url}&sig=${i}`;

  card.innerHTML = `
    <img src="${imgUrl}" alt="${cat.name} Wallpaper ${i}">
    <div class="info">${cat.name} Wallpaper ${i}</div>

    <div class="ad-box">Advertisement</div>

    <div class="actions">
      <button class="download" onclick="window.open('${imgUrl}','_blank')">Download</button>
      <button class="like">Like</button>
      <button class="comment">Comment</button>
    </div>
  `;

  gallery.appendChild(card);
}