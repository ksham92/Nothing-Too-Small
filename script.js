// FIREBASE IMPORTS (CDN)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getStorage, ref, uploadBytes, getDownloadURL } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js";

// YOUR FIREBASE CONFIG
const firebaseConfig = {
  apiKey: "AIzaSyAZLZl--E6FEE_eQtCl_rNKZmjp4HPewEw",
  authDomain: "nothing-too-small-79d1e.firebaseapp.com",
  projectId: "nothing-too-small-79d1e",
  storageBucket: "nothing-too-small-79d1e.firebasestorage.app",
  messagingSenderId: "688893519076",
  appId: "1:688893519076:web:a5efe9820dd17e24bc38f1",
  measurementId: "G-Q83ZKR6RKB"
};

// INIT FIREBASE
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const storage = getStorage(app);

// =======================
// ADD ITEM (ADMIN PAGE)
// =======================
async function addItem() {
  const title = document.getElementById("title").value;
  const price = document.getElementById("price").value;
  const desc = document.getElementById("desc").value;
  const file = document.getElementById("imageFile").files[0];

  if (!title || !price || !file) {
    alert("Fill out title, price, and image");
    return;
  }

  try {
    // Upload image
    const storageRef = ref(storage, "images/" + Date.now() + "_" + file.name);
    await uploadBytes(storageRef, file);

    // Get image URL
    const imageURL = await getDownloadURL(storageRef);

    // Save item to Firestore
    await addDoc(collection(db, "items"), {
      title: title,
      price: price,
      desc: desc,
      image: imageURL,
      createdAt: Date.now()
    });

    alert("Item added!");

    // Clear inputs
    document.getElementById("title").value = "";
    document.getElementById("price").value = "";
    document.getElementById("desc").value = "";
    document.getElementById("imageFile").value = "";

  } catch (error) {
    console.error(error);
    alert("Error adding item");
  }
}

// =======================
// LOAD ITEMS (HOME PAGE)
// =======================
async function loadItems() {
  const container = document.getElementById("catalog");
  if (!container) return;

  container.innerHTML = "Loading...";

  try {
    const querySnapshot = await getDocs(collection(db, "items"));

    container.innerHTML = "";

    querySnapshot.forEach((doc) => {
      const item = doc.data();

      container.innerHTML += `
        <div class="item">
          <img src="${item.image}" style="width:100%; height:200px; object-fit:cover;">
          <h3>${item.title}</h3>
          <p style="font-weight:bold;">$${item.price}</p>
          <p style="color:gray;">${item.desc || ""}</p>
        </div>
      `;
    });

    if (container.innerHTML === "") {
      container.innerHTML = "<p>No items yet</p>";
    }

  } catch (error) {
    console.error(error);
    container.innerHTML = "<p>Error loading items</p>";
  }
}

// =======================
// MAKE FUNCTIONS GLOBAL
// =======================
window.addItem = addItem;
window.loadItems = loadItems;
