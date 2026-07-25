const singers = [
  {name: "RM 👑", song: "Wild Flower 🌼", img: "https://i.imgur.com/8Km9tLL.png"},
  {name: "Jungkook 🎤", song: "Standing Next to You", img: "https://i.imgur.com/JqYeZ2I.png"},
  {name: "V 🎨", song: "Slow Dancing", img: "https://i.imgur.com/4AJEG7Q.png"},
  {name: "Jimin 💃", song: "Like Crazy", img: "https://i.imgur.com/L5mHq7F.png"},
  {name: "Jin 😇", song: "The Astronaut", img: "https://i.imgur.com/3Z4mG7R.png"},
  {name: "Suga 🎧", song: "Haegeum", img: "https://i.imgur.com/7k8N9P2.png"},
  {name: "J-Hope ☀️", song: "On The Street", img: "https://i.imgur.com/9B0C1D3.png"}
];

function newSinger() {
  const random = Math.floor(Math.random() * singers.length);
  const s = singers[random];
  
  document.getElementById("singerName").innerText = s.name;
  document.getElementById("singerSong").innerText = `"${s.song}"`;
  document.getElementById("singerImg").src = s.img;
}
