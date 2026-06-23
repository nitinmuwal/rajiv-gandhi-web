import { db } from "./firebase.js";

import {
collection,
getDocs
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const noticesDiv = document.getElementById("notices");

async function loadNotices(){

const querySnapshot =
await getDocs(collection(db,"notices"));

let html = "";

querySnapshot.forEach((doc)=>{

const data = doc.data();

html += `
<div style="background:white;padding:15px;margin:10px;border-radius:10px;">
<h3>${data.title}</h3>
<p>${data.content}</p>
</div>
`;

});

noticesDiv.innerHTML = html;

}

loadNotices();