const firebaseConfig = {
  apiKey: "AIzaSyC-cXtOaWIve3d2vLpAVbI0aAJrzu5AojQ",
  authDomain: "treedecorator.firebaseapp.com",
  databaseURL: "https://treedecorator-default-rtdb.firebaseio.com",
  projectId: "treedecorator",
  storageBucket: "treedecorator.firebasestorage.app",
  messagingSenderId: "1071866530834",
  appId: "1:1071866530834:web:4973bf4af9b67e85c61ccb"
};

firebase.initializeApp(firebaseConfig);
const notebook = firebase.database().ref("gifts");

const tree = document.getElementById("tree");
const count = document.getElementById("count");
const hint = document.getElementById("hint");
const hangBtn = document.getElementById("hang-button");
const cancelBtn = document.getElementById("cancel-button");

const writeBox = document.getElementById("write-box");
const form = document.getElementById("form");
const nameInput = document.getElementById("name-input");
const messageInput = document.getElementById("message-input");
const formCancel = document.getElementById("form-cancel");

const readBox = document.getElementById("read-box");
const readGift = document.getElementById("read-gift");
const readMessage = document.getElementById("read-message");
const readName = document.getElementById("read-name");
const closeBtn = document.getElementById("close-button");

let tapX = 0;
let tapY = 0;
let giftCount = 0;
let placing = false;


function showGift(gift) {
    const image = document.createElement("img");
    image.src = gift.picture;
    image.className = "gift";
    image.style.left = gift.x + "%";
    image.style.top = gift.y + "%";

    image.addEventListener("click", () =>   {
        readGift.src = gift.picture;
        readMessage.textContent = gift.message;
        readName.textContent = `from ${gift.name}`;
        readBox.showModal();
    });

    tree.appendChild(image);

    giftCount++;
    count.textContent = `gifts: ${giftCount}`;
}

notebook.on("child_added",snapshot =>   {
    showGift(snapshot.val());
});

hangBtn.addEventListener("click",() =>   {
    placing = true;
    tree.classList.add("placing");
    hint.hidden = false;
    hangBtn.hidden = true;
    cancelBtn.hidden = false;
});

function stopPlacing()  {
    placing = false;
    tree.classList.remove("placing");
    hint.hidden=true;
    hangBtn.hidden = false;
    cancelBtn.hidden = true;
}

cancelBtn.addEventListener("click",stopPlacing);

tree.addEventListener("click",e =>  {
    if(!placing) return;

    const box = tree.getBoundingClientRect();
    tapX = Math.round((e.clientX - box.left) / box.width * 100);
    tapY = Math.round((e.clientY - box.top) / box.height * 100);

    stopPlacing();
    writeBox.showModal();
});

form.addEventListener("submit", e =>    {
    e.preventDefault();
    const picture = form.querySelector("input[name='gift']:checked").value;

    notebook.push({
        name: nameInput.value.trim(),
        message: messageInput.value.trim(),
        picture: picture,
        x: tapX,
        y: tapY,
    });

    messageInput.value = "";
    writeBox.close();
})

formCancel.addEventListener("click",() =>   {
    writeBox.close();
})

closeBtn.addEventListener("click",() =>   {
    readBox.close();
})
