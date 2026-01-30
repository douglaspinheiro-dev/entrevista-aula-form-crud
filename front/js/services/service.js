let service = {
    get: function ({route}) {
        return fetch(route, {
            method: 'GET', // or 'POST', 'PUT', etc.
            headers: {
                'Content-Type': 'application/json',
                // Add other necessary headers here
            },
            // Add credentials option if needed:
            // credentials: 'include'
        }).then(response => {
            if (!response.ok) {
                // handle HTTP error statuses (404, 500, etc.)
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
    },
    post: function ({route, data}) {
        return fetch(route, {
            method: 'POST', // or 'POST', 'PUT', etc.
            headers: {
                'Content-Type': 'application/json',
                // Add other necessary headers here
            },
            body: JSON.stringify(data)
            // Add credentials option if needed:
            // credentials: 'include'
        }).then(response => {
            if (!response.ok) {
                // handle HTTP error statuses (404, 500, etc.)
                throw new Error('Network response was not ok');
            }
            return response.json();
        }).then(data => {

            return data
        }).catch(error => {
            throw new Error('Error fetching data:', error)
            // CORS errors will appear in the browser console,
            // the code only knows that an error occurred.
        });
    },
    put: function ({route, data}) {
        return fetch(route, {
            method: 'PUT', // or 'POST', 'PUT', etc.
            headers: {
                'Content-Type': 'application/json',
                // Add other necessary headers here
            },
            body: JSON.stringify(data)
            // Add credentials option if needed:
            // credentials: 'include'
        }).then(response => {
            if (!response.ok) {
                // handle HTTP error statuses (404, 500, etc.)
                throw new Error('Network response was not ok');
            }
            return response.json();
        }).then(data => {

            return data
        }).catch(error => {
            throw new Error('Error fetching data:', error)
            // CORS errors will appear in the browser console,
            // the code only knows that an error occurred.
        });
    },
    delete: function ({route}) {
        return fetch(route, {
            method: 'DELETE', // or 'POST', 'PUT', etc.
            headers: {
                'Content-Type': 'application/json',
                // Add other necessary headers here
            },
            // Add credentials option if needed:
            // credentials: 'include'
        }).then(response => {
            if (!response.ok) {
                // handle HTTP error statuses (404, 500, etc.)
                throw new Error('Network response was not ok');
            }
            return response.json();
        }
        ).then(data => {

            return data
        }
        ).catch(error => {
            throw new Error('Error fetching data:', error)
            // CORS errors will appear in the browser console,
            // the code only knows that an error occurred.
        });
    }
}

export { service };