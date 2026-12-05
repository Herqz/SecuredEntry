import { backend } from '../tools/BackendServerApi.js';
export default class DeviceManager{
    constructor(scene, auth, database, dbref, canvas, scale, fill_color, stroke_color){
        this.scene = scene;

        this.auth = auth;
        this.database = database;
        this.dbref = dbref;
        this.devicesref = dbref.ref(database, 'devices');

        this.canvas = canvas;//container for rooms and devices
        this.scale = scale;
        this.devices = [];

        this.fill_color = fill_color; //color that represent closed device
        this.stroke_color = stroke_color;

        this.init();
    }

    //on instantiate, populate canvas and devices
    init(){
        //if user have yet to login, do not proceed
        if(backend.idToken === null) return;

        //get deviceManager reference
        const deviceManager = this;
        
        /*//old
        let query = this.dbref.query(this.devicesref, this.dbref.orderByChild('user_id'), this.dbref.equalTo(this.auth.currentUser.uid));

        this.dbref.get(query).then((snapshot)=>{
            if(snapshot.exists()){
                snapshot.forEach((child_snapshot)=>{
                    let device = this.draw(child_snapshot.val(), 1);
                    this.canvas.add(device);
                    this.devices.push(device);
                });
            }
            else{
                console.log('no device found');
            }

            console.log('finishedloadingdevices');
            this.scene.events.emit('finishedloadingdevices');
        })
        .catch((error)=>{
            console.log(error.code);
            console.log(error.message);
        }); //*/

        //get devices
        backend.GetDevices().then(function(response) {
            //if user does not have any device
            if (response.message !== undefined) {
                //console
                console.log('Error: ', response.message);
                //emit event
                console.log('finishedloadingdevices');
                deviceManager.scene.events.emit('finishedloadingdevices');
                //exit
                return;
            }
            
            //otherwise, load the devices into the variable
            response.data.forEach(function(deviceData) {
                //draw it into the canvas
                let device = deviceManager.draw(deviceData, 1);
                deviceManager.canvas.add(device);

                //add to list
                deviceManager.devices.push(device);
            });

            //device loading is done
            //set depth to devices container
            deviceManager.canvas.setDepth(1);
            //emit event
            console.log('finishedloadingdevices');
            deviceManager.scene.events.emit('finishedloadingdevices');
        });
    }

    //create a new key for devices, create the obj through draw using value that would be the default, set in db
    addDevice(type = 'window'){

        /*//old
        let new_ref = this.dbref.push(this.devicesref);

        let obj = this.draw({
            rid: new_ref.key(),
            device_name: 'Device-' + (this.devices.length + 1),
            device_type: type,
            state: 'open',
            x: 0,
            y: 0
        }, 1);

        this.dbref.set(new_ref, {
            rid: new_ref.key(),
            uid: auth.currentUser.uid,
            device_name: obj.getData('device_name'),
            device_type: obj.getData('device_type'),
            state: obj.getData('state'),
            x: obj.x,
            y: obj.y
        })
        .then(()=>{
            this.canvas.add(obj);
            this.devices.push(obj);
            console.log('Successfully created a device!');
        })
        .catch((error)=>{
            obj.destroy();//basically rollback
            console.log(error.code);
            console.log(error.message);
        });
        //*/
    }

    //update device's data in db based on the device's position and 'device_name'
    updateDevice(device){
        //update the device
        /*//old
        this.dbref.update(this.dbref.ref(this.devicesref, device.getData('device_id')), {
            device_name: device.getData('device_name'),
            device_type: device.getData('device_type'),
            x: device.x / this.scale,
            y: device.y / this.scale
        })
        .then(()=>{
            console.log('Change saved successfully');
        })
        .catch((error)=>{
            //----------------WIP---------------
            //redraw, query the device's data and edit device back to how it is in the database
            console.log(error.code);
            console.log(error.message);
        });
        //*/
    }

    //--------------------------WIP----------------------------
    removeRoom(obj){
        //remove the obj, query to remove from db, remove connection
    }

    //return device by id, null if not found
    findDeviceByID(id){
        let target = null; 

        for(let i = 0; i < this.devices.length; i++){
            if(this.devices[i].getData('device_id') == id){
                target = this.devices[i];
                break;
            }
        }

        return target;
    }

    //make and return a circle representing a device in database
    draw(data, depth){
        let device = this.scene.add.container(data.x * this.scale, data.y * this.scale)
            .setDepth(depth)
            .setData('device_id', data.device_id)
            .setData('device_name', data.device_name)
            .setData('device_type', data.device_type)
            .setData('state', data.state)
            .setData('rooms', []);
        let circle = this.scene.add.circle(0, 0, 25, (data.state == "closed")? this.fill_color : 0xff3263, 1)
            .setStrokeStyle(2, this.stroke_color)
            .setScale(this.scale);
        let label = this.scene.add.text(0, 0, data.device_type.charAt(0).toUpperCase(), {fontFamily: 'Arial', color: '#000000', fontSize: 30, fontStyle:'bold'})
            .setOrigin(0.5)
            .setScale(this.scale);

        //monitor device's state
        /*//old
        let state_ref = this.dbref.ref(this.database, "devices/" + data.device_id + "/state");
        this.dbref.onValue(state_ref, (live_snapshot)=>{
            let state = live_snapshot.val();
            circle.setFillStyle((state == "closed")? this.fill_color : 0xff3263);
        });
        //*/
        //get the DeviceManager's reference
        const deviceManager = this;
        //add listener on to the device state
        try{
            backend.ListenDeviceState(data.device_id, function(device){
                //update the object's color
                circle.setFillStyle((device.state === "closed")? deviceManager.fill_color : 0xff3263);
            });
        }
        catch(e) {
            console.log('DeviceManager.draw Error: ', e);
        }

        device.add([circle, label]);
        return device;
    }

}