import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import auth from "../../firebase";

interface UserInfo {
    displayName: string | null;
    email: string | null;
    photoURL: string | null;
    providerId: string | null;
}

export function socioAuthData() {

    const [user, setUser] = useState<UserInfo | null>(null);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            console.log(currentUser);

            const provider: UserInfo | undefined = currentUser?.providerData[0];
            console.log(provider);

            if (!currentUser || !provider) {
                setUser(null);
                return;
            }

            const { displayName, email, photoURL, providerId }: UserInfo = provider;
            if (displayName && email && photoURL && providerId) {
                setUser({ displayName, email, photoURL, providerId });
            }
        });
        return unsubscribe;
    }, []);

    return user
}

