// How to use Firebase's product
// the imported tools are passed into the game's registry (see 'Game Config' using ctrl + f)
// example to use, call this.registry.get('authref').createUserWithEmailAndPassword(...)


//Import firebase SDK
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-analytics.js";
import { getDatabase, ref, set, get, onValue, onChildAdded, query, orderByChild, orderByKey, equalTo, update, push, limitToLast } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-database.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-auth.js";

//Import fetchEventSource from @microsoft/fetch-event-source 
import { fetchEventSource as microsoftFetchEventSource } from "https://cdn.jsdelivr.net/npm/@microsoft/fetch-event-source@2.0.1/+esm";

//Import scenes
import { Login } from './scenes/Login.js';
import { LandingPage } from './scenes/LandingPage.js';


// Secured Entry's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyDzoDxsF6vqrlffcxczmPoN0BtLsDSAf1I",
    authDomain: "sentry-d-entry.firebaseapp.com",
    databaseURL: "https://sentry-d-entry-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "sentry-d-entry",
    storageBucket: "sentry-d-entry.firebasestorage.app",
    messagingSenderId: "133025887986",
    appId: "1:133025887986:web:21bfc52015a2495824426b",
    measurementId: "G-M63HK2FL1L"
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
            game.registry.set('dbref', { ref, set, get, onValue, onChildAdded, query, orderByChild, orderByKey, equalTo, update, push, limitToLast });
            game.registry.set('auth', auth);
            game.registry.set('authref', { createUserWithEmailAndPassword, signInWithEmailAndPassword })
            game.registry.set('fetchEventSource', microsoftFetchEventSource);
        }
    }
}

new Phaser.Game(config);

//export fetchEventSource
export const fetchEventSource = microsoftFetchEventSource;