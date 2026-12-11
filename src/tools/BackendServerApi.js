/*

To use this:
1. ensure that the "FastifyServer" in this server contained the Backend url
2. import {backend} from './BackendServerApi.js';
3. call the methods via backend (ex: 'backend.Register("email@gmail.com", "password");')
IMPORTANT: remove 'import { EventSource } from "eventsource";', it was used to test a function
*/

//testing ListenDeviceState
import { fetchEventSource } from '../main.js';


//setting
const FastifyServer = 'https://103-181-143-2.sslip.io';




//create the object
export const backend = {

    //attribute of this object
    idToken: null,
    refreshToken: null,
    expiresIn: null,


    //======================================================================================

    //register (create a new account)
    async Register(email, password) {
        const result = await fetch(
            FastifyServer + '/auth/register',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    'email': email,
                    'password': password
                })
            }
        );

        //get the data
        const response = await result.json();
        //if error found
        if (!result.ok) {
            return {message: response.message};
        }

        //set this object's attribute
        this.idToken = response.data.idToken;
        this.refreshToken = response.data.refreshToken;
        this.expiresIn = response.data.expiresIn;


        return response;

        /*
        returns:
        {
            data:
            {
            'uid': "xx...",
            'idToken': "xx...",
            'refreshToken': "xx...",
            'expiresIn': "3600"
            }
        }
        
        note: use this idToken for your idToken in the Authorization header//*/
    },





    //======================================================================================

    //login (get idToken without creating a new account)
    async Login(email, password) {
        const result = await fetch(
            FastifyServer + '/auth/login',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    'email': email,
                    'password': password
                })
            }
        );

        //get the data
        const response = await result.json();
        if (!result.ok) {
            return {message: response.message};
        }

        //set the attribute
        this.idToken = response.data.idToken;
        this.refreshToken = response.data.refreshToken;
        this.expiresIn = response.data.expiresIn

        /*
        returns:
        {
            data:
            {
            'uid': "xx...",
            'idToken': "xx...",
            'refreshToken': "xx...",
            'expiresIn': "3600"
            }
        }
        
        //*/
        return response;
    },





    //======================================================================================

    //get many devices from one user
    async GetDevices() {
        const result = await fetch(
            FastifyServer + '/devices',
            {
                method: 'GET',
                headers: {
                    Authorization: `Bearer ${this.idToken}`
                }
            }
        );

        //get the data
        const response = await result.json();
        if (!result.ok) {
            return {message: response.message};
        }

        /*
        returns:
        {
            devices:
            [
                {
                    device_id: 'device1',
                    ...
                },
                {
                    ...
                },
                ...
            ]
        }
        
        //*/
        return response;
    },





    //======================================================================================

    //get one device from one
    async GetDeviceByDeviceId(device_id) {
        const result = await fetch(
            FastifyServer + '/devices/' + device_id,
            {
                method: 'GET',
                headers: {
                    Authorization: `Bearer ${this.idToken}`
                }
            }
        );

        //get the data
        const response = await result.json();
        if (!result.ok) {
            return {message: response.message};
        }

        /*
        returns:
        
        {
            device_id: 'device1',
            ...
        }
        
        //*/
        return response;
    },





    //======================================================================================

    //get many rooms from one user
    async GetRooms() {
        const result = await fetch(
            FastifyServer + '/rooms',
            {
                method: 'GET',
                headers: {
                    Authorization: `Bearer ${this.idToken}`
                }
            }
        );

        //get the data
        const response = await result.json();
        if (!result.ok) {
            return {message: response.message};
        }

        /*
        returns:
        {
            rooms:
            [
                {
                    room_id: 'room1',
                    ...
                },
                {
                    ...
                },
                ...
            ]
        }
        
        //*/
        return response;
    },





    //======================================================================================

    //get one room from one user
    async GetRoomByRoomId(room_id) {
        const result = await fetch(
            FastifyServer + '/rooms/' + room_id,
            {
                method: 'GET',
                headers: {
                    Authorization: `Bearer ${this.idToken}`
                }
            }
        );

        //get the data
        const response = await result.json();
        if (!result.ok) {
            return {message: response.message};
        }

        /*
        returns:
        
        {
            room_id: 'room1',
            ...
        }
        
        //*/
        return response;
    },





    //======================================================================================

    //get many logs from one user
    async GetLogs() {
        const result = await fetch(
            FastifyServer + '/logs',
            {
                method: 'GET',
                headers: {
                    Authorization: `Bearer ${this.idToken}`
                }
            }
        );

        //get the data
        const response = await result.json();
        if (!result.ok) {
            return {message: response.message};
        }

        /*
        returns:
        {
            logs:
            [
                {
                    log_id: 'log-device1-6ace29d827a61',
                    ...
                },
                {
                    ...
                },
                ...
            ]
        }
        
        //*/
        return response;
    },





    //======================================================================================

    //get one log from one user
    async GetLogByLogId(log_id) {
        const result = await fetch(
            FastifyServer + '/logs/' + log_id,
            {
                method: 'GET',
                headers: {
                    Authorization: `Bearer ${this.idToken}`
                }
            }
        );

        //get the data
        const response = await result.json();
        if (!result.ok) {
            return {message: response.message};
        }

        /*
        returns:
        {
            log_id: 'log-device1-6ace29d827a61',
            ...
        }
        
        //*/
        return response;
    },





    //======================================================================================

    //get many logs from one device
    async GetLogsByDeviceId(device_id) {
        const result = await fetch(
            FastifyServer + '/devices/' + device_id + '/logs',
            {
                method: 'GET',
                headers: {
                    Authorization: `Bearer ${this.idToken}`
                }
            }
        );

        //get the data
        const response = await result.json();
        if (!result.ok) {
            return {message: response.message};
        }

        /*
        returns:
        {
            logs:
            [
                {
                    log_id: 'log-device1-6ace29d827a61',
                    ...
                },
                {
                    ...
                },
                ...
            ]
        }
        
        //*/
        return response;
    },





    //======================================================================================

    //get one log from one device
    async GetLogByDeviceLogId(device_id, log_id) {
        const result = await fetch(
            FastifyServer + '/devices/' + device_id + '/logs/' + log_id,
            {
                method: 'GET',
                headers: {
                    Authorization: `Bearer ${this.idToken}`
                }
            }
        );

        //get the data
        const response = await result.json();
        if (!result.ok) {
            return {message: response.message};
        }

        /*
        returns:
        {
            log_id: 'log-device1-6ace29d827a61',
            ...
        }
        
        //*/
        return response;
    },





    //======================================================================================

    //get many logs from one room
    async GetLogsByRoomId() {
        const result = await fetch(
            FastifyServer + '/rooms/' + room_id + '/logs',
            {
                method: 'GET',
                headers: {
                    Authorization: `Bearer ${this.idToken}`
                }
            }
        );

        //get the data
        const response = await result.json();
        if (!result.ok) {
            return {message: response.message};
        }

        /*
        returns:
        {
            logs:
            [
                {
                    log_id: 'log-device1-6ace29d827a61',
                    ...
                },
                {
                    ...
                },
                ...
            ]
        }
        
        //*/
        return response;
    },





    //======================================================================================

    //get one log from one room
    async GetLogByRoomLogId(room_id, log_id) {
        const result = await fetch(
            FastifyServer + '/rooms/' + room_id + '/logs/' + log_id,
            {
                method: 'GET',
                headers: {
                    Authorization: `Bearer ${this.idToken}`
                }
            }
        );

        //get the data
        const response = await result.json();
        if (!result.ok) {
            return {message: response.message};
        }

        /*
        returns:
        {
            log_id: 'log-device1-6ace29d827a61',
            ...
        }
        
        //*/
        return response;
    },





    //======================================================================================

    //get many rdlinks from one device
    async GetRdlinksByDeviceId(device_id) {
        const result = await fetch(
            FastifyServer + '/devices/' + device_id + '/room_device_links',
            {
                method: 'GET',
                headers: {
                    Authorization: `Bearer ${this.idToken}`
                }
            }
        );

        //get the data
        const response = await result.json();
        if (!result.ok) {
            return {message: response.message};
        }

        /*
        returns:
        {
            rdlinks:
            [
                {
                    rdlink_id: 'log-device1-6ace29d827a61',
                    room_id: 'room1',
                    ...
                },
                {
                    ...
                },
                ...
            ]
        }
        
        //*/
        return response;
    },





    //======================================================================================

    //get many rdlinks from one room
    async GetRdlinksByRoomId(room_id) {
        const result = await fetch(
            FastifyServer + '/rooms/' + room_id + '/room_device_links',
            {
                method: 'GET',
                headers: {
                    Authorization: `Bearer ${this.idToken}`
                }
            }
        );

        //get the data
        const response = await result.json();
        if (!result.ok) {
            return {message: response.message};
        }

        /*
        returns:
        {
            rdlinks:
            [
                {
                    rdlink_id: 'log-device1-6ace29d827a61',
                    room_id: 'room1',
                    ...
                },
                {
                    ...
                },
                ...
            ]
        }
        
        //*/
        return response;
    },





    //======================================================================================

    //create device
    async PostDevice(device_id, device_name, device_type, state, x, y) {
        const result = await fetch(
            FastifyServer + '/devices',
            {
                'method': 'POST',
                'headers': {
                    'Authorization': `Bearer ${this.idToken}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(
                    {
                        device_id: device_id,
                        device_name: device_name,
                        device_type: device_type,
                        state: state,
                        x: x,
                        y: y
                    }
                )
            }
        );

        //get the data
        const response = await result.json();
        if (!result.ok) {
            return {message: response.message};
        }

        /*
        returns:
        {
            device_id: 'device1',
            ...
        }
        
        //*/
        return response;
    },





    //======================================================================================

    //create room
    async PostRoom(room_id, room_name, width, height, x, y) {
        const result = await fetch(
            FastifyServer + '/rooms',
            {
                'method': 'POST',
                'headers': {
                    'Authorization': `Bearer ${this.idToken}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(
                    {
                        room_id: room_id,
                        room_name: room_name,
                        width: width,
                        height: height,
                        x: x,
                        y: y
                    }
                )
            }
        );

        //get the data
        const response = await result.json();
        if (!result.ok) {
            return {message: response.message};
        }

        /*
        returns:
        {
            room_id: 'room1',
            ...
        }
        
        //*/
        return response;
    },





    //======================================================================================

    //create room device link (rdlink)
    async PostRdlink(device_id, room_id) {
        const result = await fetch(
            FastifyServer + '/room_device_links',
            {
                'method': 'POST',
                'headers': {
                    'Authorization': `Bearer ${this.idToken}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(
                    {
                        device_id: device_id,
                        room_id: room_id,
                    }
                )
            }
        );

        //get the data
        const response = await result.json();
        if (!result.ok) {
            return {message: response.message};
        }

        /*
        returns:
        {
            rdlink_id: 'room1_device2',
            room_id: 'room1',
            ...
        }
        
        //*/
        return response;
    },





    //======================================================================================

    //update device
    async PatchDevice(device_id, newValues = { device_name: undefined, device_type: undefined, x: undefined, y: undefined }) {
        //process input
        const updateValue = {};
        if (newValues.device_name !== undefined)
            updateValue.device_name = newValues.device_name;
        if (newValues.device_type !== undefined)
            updateValue.device_type = newValues.device_type;
        if (newValues.x !== undefined)
            updateValue.x = newValues.x;
        if (newValues.y !== undefined)
            updateValue.y = newValues.y;

        const result = await fetch(
            FastifyServer + '/devices/' + device_id,
            {
                'method': 'PATCH',
                'headers': {
                    'Authorization': `Bearer ${this.idToken}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(
                    {
                        ...updateValue
                    }
                )
            }
        );

        //get the data
        const response = await result.json();
        if (!result.ok) {
            return {message: response.message};
        }

        /*
        returns:
        {
            device_id: 'device1',
            ...
        }
        
        //*/
        return response;
    },





    //======================================================================================

    //update room
    async PatchRoom(room_id, newValues = { room_name: undefined, width: undefined, height: undefined, x: undefined, y: undefined }) {
        //process input
        const updateValue = {};
        if (newValues.room_name !== undefined)
            updateValue.room_name = newValues.room_name;
        if (newValues.width !== undefined)
            updateValue.width = newValues.width;
        if (newValues.height !== undefined)
            updateValue.height = newValues.height;
        if (newValues.x !== undefined)
            updateValue.x = newValues.x;
        if (newValues.y !== undefined)
            updateValue.y = newValues.y;

        const result = await fetch(
            FastifyServer + '/rooms/' + room_id,
            {
                'method': 'PATCH',
                'headers': {
                    'Authorization': `Bearer ${this.idToken}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(
                    {
                        ...updateValue
                    }
                )
            }
        );

        //get the data
        const response = await result.json();
        if (!result.ok) {
            return {message: response.message};
        }

        /*
        returns:
        {
            room_id: 'device1',
            ...
        }
        
        //*/
        return response;
    },





    //======================================================================================

    //update rdlink
    async PatchRdlink(rdlink_id, newValues = { room_id: undefined, device_id: undefined }) {
        //process newValues
        const updateValue = {};
        if (newValues.room_id !== undefined)
            updateValue.room_id = newValues.room_id;
        if (newValues.device_id !== undefined)
            updateValue.device_id = newValues.device_id;

        const result = await fetch(
            FastifyServer + '/room_device_id/' + rdlink_id,
            {
                'method': 'PATCH',
                'headers': {
                    'Authorization': `Bearer ${this.idToken}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(
                    {
                        ...updateValue
                    }
                )
            }
        );

        //get the data
        const response = await result.json();
        if (!result.ok) {
            return {message: response.message};
        }

        /*
        returns:
        {
            rdlink_id: 'room1_device2',
            ...
        }
        
        //*/
        return response;
    },





    //======================================================================================

    //delete device
    async DeleteDevice(device_id) {
        const result = await fetch(
            FastifyServer + '/devices/' + device_id,
            {
                'method': 'DELETE',
                'headers': {
                    'Authorization': `Bearer ${this.idToken}`
                }
            }
        );

        //get the data
        const response = await result.json();
        if (!result.ok) {
            return {message: response.message};
        }

        /*
        returns:
        {
            message: 'Device (id: deviceasdf) deleted',
            device_id: deviceasdf
        }
        
        //*/
        return response;
    },





    //======================================================================================

    //delete room
    async DeleteRoom(room_id) {
        const result = await fetch(
            FastifyServer + '/rooms/' + room_id,
            {
                'method': 'DELETE',
                'headers': {
                    'Authorization': `Bearer ${this.idToken}`
                }
            }
        );

        //get the data
        const response = await result.json();
        if (!result.ok) {
            return {message: response.message};
        }

        /*
        returns:
        {
            message: 'Room (id: roomasdf) deleted',
            room_id: roomasdf
        }
        
        //*/
        return response;
    },





    //======================================================================================

    //delete room device link
    async DeleteRdlink() {
        const result = await fetch(
            FastifyServer + '/room_device_links/' + rdlink_id,
            {
                'method': 'DELETE',
                'headers': {
                    'Authorization': `Bearer ${this.idToken}`
                }
            }
        );

        //get the data
        const response = await result.json();
        if (!result.ok) {
            return {message: response.message};
        }

        /*
        returns:
        {
            message: 'Room device link (id: rdlinkasdf) deleted',
            rdlink_id: rdlinkasdf
        }
        
        //*/
        return response;
    },





    //======================================================================================

    //a function that listens to fastify server for state changes
    async ListenDeviceState (device_id, onStateChangeCallback) { //onStateChangeCallback(device) where device have ".device_id" and ".state"
        //create a controller to tell the backend server when to close the connection
        const controller = new AbortController();

        //connect to the http connection 
        await fetchEventSource(
            FastifyServer + '/devices/' + device_id + '/events',
            {
                'method': 'GET',
                'headers': {
                    'Authorization': `Bearer ${this.idToken}`,
                    'Accept': 'text/event-stream'
                },
                //on opened connection
                async onopen (response) {
                    //get response status
                    //console.log('Connection status: ' + response.status);
                    //if error found
                    if (!response.ok) {
                        throw new error('Server returned: ' + response.status);
                    }
                },
                //on getting a message
                onmessage(ssEvent) {
                    //get the data
                    const sseData = JSON.parse(ssEvent.data);
                    //constant sseData should contain '.device_id' and '.state'
                    onStateChangeCallback(sseData);
                },
                //on getting an error
                onerror(error) {
                    console.error('Live device state SSE error: ', error);
                }
            }
        ).then(
            /*upon connection:*/
            function(){
                //add a listener that will close the connection upon leaving the page
                window.addEventListener('beforeunload', function() {
                    //close the connection
                    controller.abort();
                });
            }
        );
        //returns a controller so front end could stop the connection
        return controller;
    },





    //======================================================================================

    //a function that listens to fastify server for state changes
    async ListenLogUpdate (onAddCallback) { //onAddCallback(logs) where logs have ".device_id" and ".state"
        //create a controller to tell the backend server when to close the connection
        const controller = new AbortController();

        //connect to the http connection 
        await fetchEventSource(
            FastifyServer + '/logs/events',
            {
                'method': 'GET',
                'headers': {
                    'Authorization': `Bearer ${this.idToken}`,
                    'Accept': 'text/event-stream'
                },
                //on opened connection
                async onopen (response) {
                    //get response status
                    //console.log('Connection status: ' + response.status);
                    //if error found
                    if (!response.ok) {
                        throw new error('Server returned: ' + response.status);
                    }
                },
                //on getting a message
                onmessage(ssEvent) {
                    //get the data
                    const sseData = JSON.parse(ssEvent.data);
                    //constant sseData should contain '.device_id', '.state', 'log_id', etc...
                    onAddCallback(sseData);
                },
                //on getting an error
                onerror(error) {
                    console.error('Live device state SSE error: ', error);
                }
            }
        ).then(
            /*upon connection:*/
            function(){
                //add a listener that will close the connection upon leaving the page
                window.addEventListener('beforeunload', function() {
                    //close the connection
                    controller.abort();
                });
            }
        );
        //returns a controller so front end could stop the connection
        return controller;
    }





    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================
    //======================================================================================

}; //end of the object









