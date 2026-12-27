// Automatic backup for the website: Google sign-in and a private Firestore database (project my-words-9ad35).
// These connection details are public by design. The database rules let each signed-in person open only users/<their own id>/.
window.BACKUP=async()=>{
  const from='https://www.gstatic.com/firebasejs/13.5.1/firebase-';
  const [A,U,F]=await Promise.all(['app','auth','firestore'].map(n=>import(from+n+'.js')));
  const app=A.initializeApp({apiKey:'AIzaSyBzJxeH2-KPqWpep3Pg-ADQvUwSQWBwnQg',authDomain:'my-words-9ad35.firebaseapp.com',projectId:'my-words-9ad35',appId:'1:735534640744:web:e108b1161e65ec881f55dd'});
  const auth=U.getAuth(app), db=F.initializeFirestore(app,{ignoreUndefinedProperties:true});
  return {
    onUser:f=>U.onAuthStateChanged(auth,f),
    signIn:()=>U.signInWithPopup(auth,new U.GoogleAuthProvider()),
    signOut:()=>U.signOut(auth),
    list(uid,name){
      const c=F.collection(db,'users',uid,name); let seen=false,missed=false;
      return {
        onSnapshot:(next,fail)=>F.onSnapshot(c,{includeMetadataChanges:true},s=>{
          const news=s.docChanges().length>0;
          if(s.metadata.fromCache){missed||=news;return}
          if(seen&&!news&&!missed)return;
          seen=true;missed=false;next(s);
        },fail),
        doc:id=>({set:v=>F.setDoc(F.doc(c,id),v),delete:()=>F.deleteDoc(F.doc(c,id))}),
        many(rows){const b=F.writeBatch(db);for(const [id,v] of rows)v?b.set(F.doc(c,id),v):b.delete(F.doc(c,id));return b.commit()}
      };
    }
  };
};
