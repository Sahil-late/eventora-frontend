import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import auth from "../../firebase";

export function socioAuthData() {
    const [user, setUser] = useState<any | null>(null);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            console.log(currentUser?.providerData[0]!);
            const { displayName,
                email,
                photoURL,
                providerId
            }: any = currentUser?.providerData[0]!
            setUser({
                displayName,
                email,
                photoURL,
                providerId
            });
        });

        return unsubscribe;
    }, []);

    return user
}