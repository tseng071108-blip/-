// 1. 圖片輪播（整合 setInterval 與按鈕控制）
let idx = 0;
let imgArr = [
	"https://tseng071108-blip.github.io/ncyu1209/你誰.jpg",
	"https://tseng071108-blip.github.io/ncyu1209/庫拉皮卡.jpg",
	"https://tseng071108-blip.github.io/ncyu1209/阿爾敏.jpg"
];
let timer = null;
let isPlaying = true;

function showImg() {
	document.getElementById("carousel-img").src = imgArr[idx];
	idx = (idx + 1) % imgArr.length;
}

function nextImg() {
	showImg();
}

function toggleCarousel() {
	let btn = document.getElementById("toggle-btn");
	let status = document.getElementById("status-text");

	if (isPlaying) {
		clearInterval(timer);
		isPlaying = false;
		btn.innerHTML = "繼續輪播";
		status.innerHTML = "輪播狀態：已暫停";
	} else {
		timer = setInterval(showImg, 2000);
		isPlaying = true;
		btn.innerHTML = "暫停輪播";
		status.innerHTML = "輪播狀態：播放中";
	}
}

// 頁面一開始就顯示第一張並開始輪播
showImg();
timer = setInterval(showImg, 2000);

// 2. 滑鼠移入／移出互動
let hoverImg = document.getElementById("hover-img");
let quote = document.getElementById("quote");

hoverImg.addEventListener("mouseover", function () {
	this.src = "https://tseng071108-blip.github.io/ncyu1209/庫拉皮卡.jpg";
	quote.innerHTML = "切換角色：庫拉皮卡登場！";
});

hoverImg.addEventListener("mouseout", function () {
	this.src = "https://tseng071108-blip.github.io/ncyu1209/阿爾敏.jpg";
	quote.innerHTML = "把滑鼠移到圖片上看看變化！";
});

// 3. 應援留言板（改自公佈欄）
let nickname = document.getElementById("nickname");
let message = document.getElementById("message");
let postBtn = document.getElementById("post-btn");
let boardList = document.getElementById("board-list");

postBtn.addEventListener("click", function () {
	if (nickname.value.trim() === "" || message.value.trim() === "") {
		alert("請先輸入暱稱和留言內容！");
		return;
	}

	let newPost = `
    <div class="post">
      <h3>${nickname.value}</h3>
      <p>${message.value}</p>
    </div>
  `;

	// 把最新留言加在最上面
	boardList.innerHTML = newPost + boardList.innerHTML;
	nickname.value = "";
	message.value = "";
});