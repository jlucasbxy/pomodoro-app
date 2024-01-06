import { useCallback, useEffect, useState } from "react";


enum Permissions {
    granted,
    denied,
    default
}

interface NotifyOptions {
    title: string,
    body: string,
    icon: string
}

export function useNotification() {

    const [permission, setPermission] = useState<Permissions>();

    useEffect(() => {
        Notification.requestPermission().then((permission) => {
            const permissions = {
                'granted': Permissions.granted,
                'default': Permissions.default,
                'denied': Permissions.denied
            };
            setPermission(permissions[permission]);
        }).catch(() => {
            setPermission(Permissions.denied);
        });
    }, []);

    const notify = useCallback(({ title, body, icon }: NotifyOptions) => {
        if (permission !== Permissions.granted) return;
        new Notification(title, { body, icon })
    }, [permission]);

    return {notify};
}