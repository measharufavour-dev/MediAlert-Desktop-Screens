 
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.13.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.13.0/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyAS1QvTqJcCTmrBGb_68ZP5p66iX3KouSM",
    authDomain: "medialert-desktop-app.firebaseapp.com",
    projectId: "medialert-desktop-app",
    storageBucket: "medialert-desktop-app.firebasestorage.app",
    messagingSenderId: "739269722695",
    appId: "1:739269722695:web:2e4507f60bc1180ff02762",
    measurementId: "G-NYEPJ6ZPWQ"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
 


  // Signup element from html

const signupBtn = document.querySelector("#btn");

signupBtn.addEventListener("click", (e) => {
  e.preventDefault();
  const email = document.querySelector("#email").value;
  const password = document.querySelector("#password").value;
  createUserWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      // Signed up
      const user = userCredential.user;
      const userData = {
        uid: user.uid,
        email: user.email,
      };
      console.log(userData);
      // Add a new document in collection "cities"
      setDoc(doc(db, "users", "user.uid", userData), {});

      // ...
    })
    .catch((error) => {
      const errorCode = error.code;
      const errorMessage = error.message;
      // ..
    });
});
