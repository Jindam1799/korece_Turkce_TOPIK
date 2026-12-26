/* © 2026 JINDAM LANGUAGE LAB (WONJU) · Google 로그인과 기록 저장 (Firebase). 로그인 창을 열거나 로그인한 사람만 이 파일을 불러온다.
 * firebaseConfig는 공개되는 값이다. 기록은 tools/firestore.rules 보안 규칙으로 보호한다: 본인만 읽고 쓰고 지울 수 있다. */
const V='https://www.gstatic.com/firebasejs/12.6.0/';
const [{initializeApp},A,F]=await Promise.all([import(V+'firebase-app.js'),import(V+'firebase-auth.js'),import(V+'firebase-firestore-lite.js')]);
const app=initializeApp({apiKey:'AIzaSyDF4Y_i4-FHLAF-_azvC8KjWD4xvLeK_a0',authDomain:'deongi-bc562.firebaseapp.com',projectId:'deongi-bc562',storageBucket:'deongi-bc562.firebasestorage.app',messagingSenderId:'77720250854',appId:'1:77720250854:web:8950a2136ba27a1d0d0e27'},'deongi');
const auth=A.getAuth(app),db=F.getFirestore(app),GAMES=['tr','my','az'];
const ref=(u,g)=>F.doc(db,'users',u,'games',g);
const prov=()=>{const p=new A.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});return p};
await auth.authStateReady();
export const user=()=>auth.currentUser;
export async function signIn(lang){auth.languageCode=lang||'tr';return(await A.signInWithPopup(auth,prov())).user}
// deongi.com üyeliğini sormak için Google imzalı kısa süreli kanıt
export const token=()=>auth.currentUser?auth.currentUser.getIdToken():Promise.reject(new Error('signed-out'));
export const signOut=()=>A.signOut(auth);
// decide(cloud|null) → 저장할 {v,rev,xp,level,data} 또는 null(저장 안 함). 다른 기기와 동시에 저장해도 겹쳐 쓰지 않는다
export async function tx(game,decide){const u=auth.currentUser;if(!u)throw new Error('signed-out');
 return F.runTransaction(db,async t=>{const r=ref(u.uid,game),d=await t.get(r),out=await decide(d.exists()?d.data():null);if(out)t.set(r,{...out,at:F.serverTimestamp()});return out})}
// 계정 삭제: 본인 확인 → 저장된 기록 전부 삭제 → 로그인 계정 삭제
export async function removeAccount(){let u=auth.currentUser;if(!u)throw new Error('signed-out');
 if(Date.now()-Date.parse(u.metadata.lastSignInTime)>2*60e3)await A.reauthenticateWithPopup(u,prov());
 u=auth.currentUser;await Promise.all(GAMES.map(g=>F.deleteDoc(ref(u.uid,g))));await A.deleteUser(u)}
// 쿠폰 1개 = Google 계정 1개: coupons/{id} 문서에 처음 등록한 계정을 적는다 (규칙: 만들기만 가능, 수정·삭제 불가)
export async function claimCoupon(id){const u=auth.currentUser;if(!u)throw new Error('signed-out');const r=F.doc(db,'coupons',id);
 const look=s=>{const d=s.data()||{},at=d.at&&d.at.toMillis?d.at.toMillis():0;return{r:d.uid===u.uid?'mine':'taken',at}};
 const s=await F.getDoc(r);if(s.exists())return look(s);
 try{await F.setDoc(r,{uid:u.uid,at:F.serverTimestamp()});return{r:'new',at:Date.now()}}catch(e){const s2=await F.getDoc(r);if(s2.exists())return look(s2);throw e}}
