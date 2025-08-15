// [START initialize_firebase_in_sw]
// Give the service worker access to Firebase Messaging.
// Note that you can only use Firebase Messaging here, other Firebase libraries
// are not available in the service worker.
importScripts('https://www.gstatic.com/firebasejs/5.5.6/firebase-app.js');
importScripts('https://www.gstatic.com/firebasejs/5.5.6/firebase-messaging.js');
//import store from "../../../../store/store.js"
//import {moduleUserNotification} from "../src/store/userNotification/moduleUserNotification.js";

// Initialize the Firebase app in the service worker by passing in the messagingSenderId.
firebase.initializeApp({
  apiKey: "AIzaSyC45-M6fivH5rarqYzRvU-jXAAvEayR9zs",
  authDomain: "inclass-299e0.firebaseapp.com",
  databaseURL: "https://inclass-299e0.firebaseio.com",
  projectId: "inclass-299e0",
  storageBucket: "inclass-299e0.appspot.com",
  messagingSenderId: "709524882544",
  appId: "1:709524882544:web:469d8da8f32123bf3460b5",
  measurementId: "G-Y1M87DWHZT"
});

// Retrieve an instance of Firebase Messaging so that it can handle background messages.
const messaging = firebase.messaging();
//messaging.usePublicVapidKey("BJiuUiQwbyQ0WFdwxnVQWNaPGmUVRZ8trteXeckpAI8p94psXuV5kn5ML-In9Yixahg_cGTeE7ZcAV2eoGmncfY");
 
messaging.setBackgroundMessageHandler(function(payload) {
  debugger
  console.log('[firebase-messaging-sw.js] Received background message ', payload);
   //var item = window.document.getElementsByClassName('feather-icon-badge')[0].textContent;
  
  // window.document.getElementsByClassName('feather-icon-badge')[0].textContent=parseInt(item)+1;
  self.clients.matchAll().then(clients => {
    clients.forEach(client => {
      client.postmessage("new message");
    });
  });
 
  //Customize notification here
  const notificationTitle = payload.data.title;
  const notificationOptions = {
    body: payload.data.body,
   // icon: '/firebase-logo.png'
  };

  //this.$store.commit("ADD_ITEM", {Title:'Background Message Title',Body:'Background Message body.', CreatedDate:new Date()})
  return self.registration.showNotification(notificationTitle,
    notificationOptions);

    
});


