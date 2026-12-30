firebase.initializeApp({
  apiKey: "AIzaSyBFIsmwjlT9SFPANhX1ChyVWjwSpwlvELo",
  authDomain: "dual-play-7fa73.firebaseapp.com",
  databaseURL: "https://dual-play-7fa73-default-rtdb.firebaseio.com",
  projectId: "dual-play-7fa73",
  appId: "1:254773418485:web:8432991f47aee960b428bc"
});
const db = firebase.database();
const $ = id => document.getElementById(id);

// handles watch, youtu.be, shorts, live, embed links or a bare ID
function getId(text) {
  const t = text.trim();
  const m = t.match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/live\/|\/embed\/)([\w-]{11})/);
  return m ? m[1] : (/^[\w-]{11}$/.test(t) ? t : null);
}