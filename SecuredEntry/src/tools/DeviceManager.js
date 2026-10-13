export default class DeviceManager{
    constructor(scene, auth, database, dbref, canvas, fill_color, stroke_color){
        this.scene = scene;

        this.auth = auth;
        this.database = database;
        this.dbref = dbref;
        this.devicesref = dbref.ref(database, 'devices');

        this.canvas = canvas;//container for rooms and devices
        this.devices = [];

        this.fill_color = fill_color;
        this.stroke_color = stroke_color;

        this.init();
    }

    //on instantiate, populate canvas and devices
    init(){
        if(this.auth.currentUser == null) return;
        
        let query = this.dbref.query(this.devicesref, this.dbref.orderByChild('user_id'), this.dbref.equalTo(this.auth.currentUser.uid));

        this.dbref.get(query).then((snapshot)=>{
            if(snapshot.exists()){
                snapshot.forEach((child_snapshot)=>{
                    let device = this.draw(child_snapshot.val());
                    this.canvas.add(device);
                    this.devices.push(device);
                });
            }
            else{
                console.log('no device found');
            }

            console.log('finishedloadingdevices');
        })
        .catch((error)=>{
            console.log(error.code);
            console.log(error.message);
        });
    }

    //create a new key for devices, create the obj through draw using value that would be the default, set in db
    addDevice(type = 'window'){
        let new_ref = this.dbref.push(this.devicesref);

        let obj = this.draw({
            rid: new_ref.key(),
            device_name: 'Device-' + (this.devices.length + 1),
            device_type: type,
            state: 'open',
            x: 0,
            y: 0
        });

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
    }

    //update device's data in db based on the device's position and 'device_name'
    updateDevice(device){
        //update the device
        this.dbref.update(this.dbref.ref(this.devicesref, device.getData('room_id')), {
            device_name: device.getData('device_name'),
            device_type: device.getData('device_type'),
            x: device.x,
            y: device.y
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
    }

    //--------------------------WIP----------------------------
    removeRoom(obj){
        //remove the obj, query to remove from db, remove connection
    }

    //make and return a rectangle representing a room in database
    draw(data){
        return this.scene.add.rectangle(data.x, data.y, 50, 50, this.fill_color, 0.7)//alpha is hardcoded for now WIP
            .setStrokeStyle(4, this.stroke_color)
            .setData('device_id', data.device_id)
            .setData('device_name', data.device_name)
            .setData('device_type', data.device_type)
            .setData('state', data.state);
    }

}