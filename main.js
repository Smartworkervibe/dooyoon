
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAc6I0OtUErCVZmH5R33KGZyGwGBJSYW2Q",
  authDomain: "dooyoon-2500d.firebaseapp.com",
  projectId: "dooyoon-2500d",
  storageBucket: "dooyoon-2500d.appspot.com",
  messagingSenderId: "304162238540",
  appId: "1:304162238540:web:f00d6abf4422b3e539c4e9",
  measurementId: "G-NH0X8SEF55"
};

// Initialize Firebase
const app = firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();

const loginForm = document.getElementById("login-form");
const userInfo = document.getElementById("user-info");
const userEmail = document.getElementById("user-email");
const loginBtn = document.getElementById("login-btn");
const signupBtn = document.getElementById("signup-btn");
const logoutBtn = document.getElementById("logout-btn");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

// Sign up new users
signupBtn.addEventListener("click", () => {
  const email = emailInput.value;
  const password = passwordInput.value;

  auth.createUserWithEmailAndPassword(email, password)
    .then((userCredential) => {
      // Signed in 
      const user = userCredential.user;
      console.log("Signed up:", user);
    })
    .catch((error) => {
      const errorCode = error.code;
      const errorMessage = error.message;
      console.error("Sign up error:", errorCode, errorMessage);
    });
});

// Sign in existing users
loginBtn.addEventListener("click", () => {
  const email = emailInput.value;
  const password = passwordInput.value;

  auth.signInWithEmailAndPassword(email, password)
    .then((userCredential) => {
      // Signed in
      const user = userCredential.user;
      console.log("Logged in:", user);
    })
    .catch((error) => {
      const errorCode = error.code;
      const errorMessage = error.message;
      console.error("Login error:", errorCode, errorMessage);
    });
});

// Logout users
logoutBtn.addEventListener("click", () => {
  auth.signOut().then(() => {
    console.log("Logged out");
  }).catch((error) => {
    console.error("Logout error:", error);
  });
});

// Listen for auth state changes
auth.onAuthStateChanged((user) => {
  if (user) {
    // User is signed in
    loginForm.style.display = "none";
    userInfo.style.display = "block";
    userEmail.textContent = user.email;
  } else {
    // User is signed out
    loginForm.style.display = "block";
    userInfo.style.display = "none";
    userEmail.textContent = "";
  }
});
