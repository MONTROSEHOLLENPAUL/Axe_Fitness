import config from './config.json' with {type:'json'};
import express from "express";
import cors from "cors";
import { OpenAI } from "openai";
import {db,auth} from "./firebase/firebase.js";

console.log(`PORT:${config.PORT}`);

const app = express();
const PORT = config.PORT||8000;

const client = new OpenAI({ 
    apiKey: config.OPENAI_API_KEY,
    baseURL:"https://api.groq.com/openai/v1" 
});

app.use(express.json());
app.use(cors());

app.use((req, res, next) => {
    console.log(`Time:${new Date().toLocaleTimeString()}|Methode:[${req.method}]|Url:${req.url}`);
    next();
});

app.get('/', (req, res) => {
    res.send("Server connected with success");
});


//view all users
app.post('/api/admin/AllCollection', async (req, res) => {
  const { email,localId} = req.body;
  console.log(`Tentative d'accès admin à la collection users par : ${email}|local Id:${localId}`);

  const ADMIN_EMAIL = "montrosehollenpaul@gmail.com"; 
  const ADMIN_PASSWORD = "123456789000";
  /*
localId: "IS385SlNZkfQEIQwlntj8NArGDt2" */

  if (!email || email.trim() !== ADMIN_EMAIL) {
    console.warn(`Accès refusé pour : ${email}`);
    return res.status(401).json({ error: "Accès refusé. Identifiants admin invalides." });
  }

  try {
    const snapshot = await db.collection('users').get();

    if (snapshot.empty) {
      return res.status(200).json([]);
    }

    const allRecords = [];
    snapshot.forEach(doc => {
      allRecords.push({
        id: doc.id,
        ...doc.data()
      });
    });

    return res.status(200).json(allRecords);

  } catch (error) {
    console.error(`Erreur admin sur la collection users :`, error);
    return res.status(500).json({ error: "Erreur interne du serveur." });
  }
});



//Registration account
app.post('/api/signUp', async(req, res) => {
    //const form = req.body;
     try {
       const {fullName,email,age,sexe,height,weight,level,purpose,specificGoal,calorieGoal,trainingDays,sessionsDays,dureeEntrainement,timePreference,exercises,programs,MaximumStrength,medicalConstraints,newsletter,password,id,membersSince} = req.body; 

       //console.log(`fullName:${fullName}|email:${email}|age:${age}|sexe:${sexe}|height:${height}|weight:${weight}|level:${level}|purpose:${purpose}`);

       const signUrl = `https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${config.FIREBASE_API_KEY}`;
    console.log(`url:${signUrl}`);
    
    const response = await fetch(signUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email.trim(),password, returnSecureToken: true })
    });

    console.log(`HTTP CODE:${response.status}|STATUS TEXT:${response.statusText}`);
    
    const authData = await response.json();
    //console.log(authData);

    if(!response.ok){
      return res.status(400).json({error:authData.error.message})
    }

    const userIdPage = authData.localId;
    console.log("compte auth creer avec succes"); 
    
    const docRef = await db.collection('fitnessDb').doc(userIdPage).set({
    fullName:String(fullName),
    email:String(email),
    age:parseInt(age),
    height:parseFloat(height),
    weight:parseFloat(weight),
    level:String(level),
    sexe:String(sexe),
    purpose:String(purpose),
    specificGoal:String(specificGoal),
    calorieGoal:parseFloat(calorieGoal),
    trainingDays:parseInt(trainingDays),
    sessionsDays:Array.isArray(sessionsDays)? sessionsDays:[],
    dureeEntrainement:parseInt(dureeEntrainement),
    timePreference:String(timePreference),
    exercises:Array.isArray(exercises)? exercises:[],
    programs:Array.isArray(programs)? programs:[],
    MaximumStrength:parseInt(MaximumStrength),
    medicalConstraints:String(medicalConstraints),
    newsletter:Boolean(newsletter),
    password:String(password),
    id:parseInt(id),
    membersSince:String(membersSince)
    })
    res.status(201).json({message:'Data saved with succes',user:docRef})
    //console.log("Data saved with succes");
     } catch (e) {
        res.status(500).json({ error: e.message });
        console.error(`Error signUp:${e.message}`);
     }
    
});

//connect to an account
app.post('/api/signIn', async (req, res) => {
  const { email, password } = req.body;
  console.log(`tentative connexion:${email}|${password}`);

  try {
    const signUrl = `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${config.FIREBASE_API_KEY}`;
    console.log(`url:${signUrl}`);
    
    const response = await fetch(signUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email.trim(), password: password, returnSecureToken: true })
    });

    console.log(`HTTP CODE:${response.status}|STATUS TEXT:${response.statusText}`);
    
    const authData = await response.json();
    //console.log(authData);

    if (!response.ok) {
      const errorMessage = authData.error && authData.error.message ? authData.error.message : 'Unknown Error';
      console.error('Erreur API REST Firebase Auth:', errorMessage);
      let clientErrorMessage = 'Incorrect email or password';
      if (errorMessage.includes('EMAIL_NOT_FOUND') || errorMessage.includes('INVALID_PASSWORD')) {
        clientErrorMessage = 'Incorrect email or password';
      } else if (errorMessage.includes('USER_DISABLED')) {
        clientErrorMessage = 'This user has been disabled.';
      } else if (errorMessage.includes('INVALID_EMAIL')) {
          clientErrorMessage = 'The email address is incorrectly formatted';
      }
      return res.status(response.status).json({ error: clientErrorMessage });
    }

    const userId = authData.localId;
    const userDocRef = db.collection('fitnessDb').doc(userId); 
    const userDoc = await userDocRef.get();
    let founded = false;
    //console.log(userDoc);

    let userProfile = {};
    if (userDoc.exists) {
      userProfile = userDoc.data();
      founded = true;
      console.log(`${userProfile.fullName} connect with succes`);
    }else{
    console.log("admin connect UID:", userId);
      userProfile = {
    fullName:String("Monterose Hollen Paul"),
    email:String("montrosehollenpaul@gmail.com"),
    age:parseInt(50),
    height:parseFloat(170),
    weight:parseFloat(65),
    level:String("beginner"),
    sexe:String("women"),
    purpose:String("muscle_gain"),
    specificGoal:String("breake my record"),
    calorieGoal:parseFloat(3500),
    trainingDays:parseInt(3),
    sessionsDays:["tuesday", "thursday", "saturday"],
    dureeEntrainement:parseInt(60),
    timePreference:String("night"),
    exercises:["crossfit", "strength", "bodyweight"],
    programs:["Deadlift", "Running", "Bench Press", "Squat"],
    MaximumStrength:parseInt(90),
    medicalConstraints:String("correct"),
    newsletter:Boolean(true),
    password:String("123@helloWorld40"),
    id:parseInt(1778761833472),
    membersSince:String("04/03/2023")
      }
    }

    res.status(200).json({
      message:(userDoc.exists)? "Connexion successful!" : "Admin Account logged in with succes",
      idToken: authData.idToken,
      refreshToken: authData.refreshToken,
      localId: userId,
      email: authData.email,
      profil: userProfile,
      account:(userDoc.exists)? "user" : "manager"
    });

  } catch (e) {
    console.error(`Error signIn: ${e.message}`);
    res.status(500).json({ error: "An error occurred while connecting to MailChimp" });
  }
});

app.patch('/api/modify', async (req, res) => {
  const { email,oldEmail,password,oldPassword} = req.body;
  console.log(`modification demandee:\nnew email:${email}/new password:${password}\nold email:${oldEmail}/old password:${oldPassword}`);

  if (password === oldPassword) {
    return res.status(400).json({ error: "the new password must be different from the old one\n\tDo not change the email!"});
  }

  try {
    const userRecord = await auth.getUserByEmail(email.trim());
    const uid = userRecord.uid;

    const updatedUser = await auth.updateUser(uid, {
      password: password
    });

    const refreshTokens = await auth.revokeRefreshTokens(uid);

    console.log(`Mot de passe modifié avec succès pour l'UID : ${uid}`);
    
    return res.status(200).json({ 
      message: "Password modified successfully!",
      uid: updatedUser.uid 
    });

  } catch (error) {
    console.error("Erreur lors de la modification :", error);

    let errorMessage = "Error during modification!";
    if (error.code === 'auth/user-not-found') {
      errorMessage = "User not found with this email";
    } else if (error.code === 'auth/invalid-password') {
      errorMessage = "The password must be a string with at least 8 characters";
    }

    return res.status(400).json({ error: errorMessage });
  }
});

//change info perso on account
app.patch('/api/changeAll',async (req, res) => {
  const {fullname,email,password,age,purpose,height,weight} = req.body;
  console.log(`edit profile:${fullname}|${email}|${password}|${age}|${purpose}|${height}|${weight}`);

  try {
    const userRecord = await auth.getUserByEmail(email.trim());
    const uid = userRecord.uid;

    const updatedUser = await auth.updateUser(uid, {
      fullname:fullname,
      height:height,
      weight:weight,
      password: password,
      age:age,
      purpose:purpose
    });

    console.log(`info personnel modifié avec succès pour l'UID : ${uid}`);
    
    return res.status(200).json({ 
      message: "info personnel modified successfully!",
      uid: updatedUser.uid 
    });
  } catch (e) {
   console.error("Erreur lors des modifications :", e.message); 
  }
})


//chat Assistant <=> user
app.post('/api/chat', async (req, res) => {

    try {
        const userMessage = req.body.message || req.body.messages;
    
    if (!userMessage) {
        return res.status(400).json({ error: "No messages received" });
    }

     const msges = [
        { 
            role: 'assistant', 
            content: "You are a helpful assistant coach. Keep your answers motivating and concise." 
        },
        { 
            role: 'user', 
            content: typeof userMessage === 'string' ? userMessage : JSON.stringify(userMessage) 
        }
    ];


        const completion = await client.chat.completions.create({
            model: "llama-3.3-70b-versatile",
            messages: msges,
            temperature: 0.7,
        });

        const aiResponse = completion.choices[0].message.content
        console.log(`user msg:${userMessage}\nIA msg:${aiResponse}`);
        
        res.json({ reply: completion.choices[0].message.content });
    } catch (e) {
        console.error(`Error:${e.message}`);
        res.status(500).json({ error: "Sorry, there was an error with the AI" });
    }
});

//data in my app
/*app.post('/api/appFit', (req, res) => {

});*/

app.listen(PORT, () => {
    console.log(`SERVER Axe Fitness:http://localhost:${PORT}`);
});