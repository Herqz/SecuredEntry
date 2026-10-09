// How to use Firebase's product
// the imported tools are passed into the game's registry (see 'Game Config' using ctrl + f)
// example to use, call this.registry.get('authref').createUserWithEmailAndPassword(...)


//Import firebase SDK
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-analytics.js";
import { getDatabase, ref, set, get, onValue, query, orderByChild, equalTo, update, push } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-database.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-auth.js";

//Import scenes
import { Login } from './scenes/Login.js';
import { LandingPage } from './scenes/LandingPage.js';


// Secured Entry's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyB6xK07jhVgGFzfV2QUgKX2n4b_WU7l4aQ",
    authDomain: "pervasive-system-0001.firebaseapp.com",
    databaseURL: "https://pervasive-system-0001-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "pervasive-system-0001",
    storageBucket: "pervasive-system-0001.firebasestorage.app",
    messagingSenderId: "24815736914",
    appId: "1:24815736914:web:1dc27c5e95f5b7e391678b",
    measurementId: "G-PLW2TXSTXD"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);
const auth = getAuth(app);


// Game Config
const config = {
    type: Phaser.AUTO,
    title: 'Secured Entry',
    description: '',
    parent: 'game-container',
    width: 1280,
    height: 720,
    backgroundColor: '#FFFFFF',
    pixelArt: false,
    scene: [
        Login,
        LandingPage
    ],
    scale: {
        mode: Phaser.Scale.RESIZE,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    callbacks: {
        preBoot: (game)=>{
            game.registry.set('database', db);
            game.registry.set('dbref', { ref, set, get, onValue, query, orderByChild, equalTo, update, push });
            game.registry.set('auth', auth);
            game.registry.set('authref', { createUserWithEmailAndPassword, signInWithEmailAndPassword })
        }
    }
}

new Phaser.Game(config);
            