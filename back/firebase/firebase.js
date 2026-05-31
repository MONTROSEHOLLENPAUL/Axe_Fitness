const admin = require('firebase-admin')
const serviceAccount = require("./firebase-service-account.json")

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: "https://fitness-app-720c6-default-rtdb.firebaseio.com",
  projectId:serviceAccount.project_id,
  authDomain: "fitness-app-720c6.firebaseapp.com",
});

const db = admin.firestore();//add user in base
const auth = admin.auth();//authentification
module.exports = {db,auth};

//npm install firebase-admin
//1)npm install firebase
//2)npm install -g firebase-tools
//firebase login
//firebase init
//firebase deploy