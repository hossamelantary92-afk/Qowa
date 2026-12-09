// Dormant connection adapter. No network requests or data uploads while disabled.
export async function connectFirebase(config) {
  if (!config || config.enabled !== true) throw new Error("Firebase is disabled");
  const keys = ["apiKey","authDomain","projectId","appId"];
  if (!keys.every(k => typeof config[k] === "string" && config[k].trim())) throw new Error("Firebase configuration incomplete");
  const base = "https://www.gstatic.com/firebasejs/13.4.0/";
  const [app,auth,db] = await Promise.all([
    import(base+"firebase-app.js"),import(base+"firebase-auth.js"),import(base+"firebase-firestore.js")
  ]);
  const instance = app.getApps().find(x=>x.name==="qowa") || app.initializeApp(Object.fromEntries(keys.map(k=>[k,config[k]])),"qowa");
  return {auth:auth.getAuth(instance),db:db.getFirestore(instance),authSDK:auth,firestoreSDK:db};
}
