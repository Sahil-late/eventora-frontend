import {
    signInWithRedirect,
    getRedirectResult,
    GoogleAuthProvider,
    GithubAuthProvider,
    signOut
} from "firebase/auth";


import auth from "../../firebase";

export const google = () => {
    return signInWithRedirect(auth, new GoogleAuthProvider());
};

export const github = () => {
    return signInWithRedirect(auth, new GithubAuthProvider());
};

export const getGoogle = () => {
    return getRedirectResult(auth);
};

export const getGithub = () => {
    return getRedirectResult(auth);
};


// export const logout = () => {
//     signOut(auth).then((user) => {
//         console.log(user);
//     }).catch((error) => {
//         console.error(error)
//     });
// }
