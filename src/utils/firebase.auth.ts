import {
    signInWithPopup,
    GoogleAuthProvider,
    GithubAuthProvider,
    signOut
} from "firebase/auth";

import auth from "../../firebase";

export const google = () => {
    return signInWithPopup(auth, new GoogleAuthProvider());
};

export const github = () => {
    return signInWithPopup(auth, new GithubAuthProvider());
};

export const logout = () => {
    signOut(auth).then((user) => {
        console.log(user);
    }).catch((error) => {
        console.error(error)
    });
}
