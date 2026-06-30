export const api = {

    async get(url) {

        const r = await fetch(url);

        const j = await r.json();

        if (!j.success)
            throw new Error(j.message);

        return j.data;

    },

    async post(url, body) {

        const r = await fetch(url, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(body)

        });

        const j = await r.json();

        if (!j.success)
            throw new Error(j.message);

        return j.data;

    },

    async delete(url, body) {

        const r = await fetch(url, {

            method: "DELETE",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(body)

        });

        const j = await r.json();

        if (!j.success)
            throw new Error(j.message);

        return j.data;

    }

};