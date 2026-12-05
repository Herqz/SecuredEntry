import { backend } from '../tools/BackendServerApi.js';
export default class RoomManager{
    constructor(scene, auth, database, dbref, canvas, scale, fill_color, stroke_color){
        this.scene = scene;

        this.auth = auth;
        this.database = database;
        this.dbref = dbref;
        this.roomsref = dbref.ref(database, 'rooms');

        this.canvas = canvas;//container for rooms and devices
        this.scale = scale;
        this.rooms = [];

        this.fill_color = fill_color;
        this.stroke_color = stroke_color;

        this.init();
    }

    //on instantiate, populate canvas and rooms
    init(){
        //check if user is logged in
        if(backend.idToken === null) return;
        
        /*//old
        let query = this.dbref.query(this.roomsref, this.dbref.orderByChild('user_id'), this.dbref.equalTo(this.auth.currentUser.uid));

        this.dbref.get(query).then((snapshot)=>{
            if(snapshot.exists()){
                snapshot.forEach((child_snapshot)=>{
                    let room = this.draw(child_snapshot.val(), 0);
                    this.canvas.add(room);
                    this.rooms.push(room);
                });
            }
            else{
                console.log('no room found');
            }

            console.log('finishedloadingrooms');
            this.scene.events.emit('finishedloadingrooms');
        })
        .catch((error)=>{
            console.log(error.code);
            console.log(error.message);
        });
        //*/

        //get the RoomManager reference
        const roomManager = this;

        //get all the room
        backend.GetRooms().then(function(response) {
            //check if user have any room
            if (response.message !== undefined) {
                console.log('Error: ', response.message);
                //emit event
                console.log('finishedloadingrooms');
                roomManager.scene.events.emit('finishedloadingrooms');
                //exit
                return;
            }

            //otherwise, get all the rooms into the variable
            response.data.forEach(function(roomData) {
                //draw the room into the canvas
                let room = roomManager.draw(roomData, 0);
                roomManager.canvas.add(room);
                
                //add to list
                roomManager.rooms.push(room);
            });

            //when loading is done
            //set the room depth
            roomManager.canvas.setDepth(0);
            //emit event
            console.log('finishedloadingrooms');
            roomManager.scene.events.emit('finishedloadingrooms');
        });
    }

    //create a new key for rooms, create the obj through draw using value that would be the default, set in db
    addRoom(){
        /*//old
        let new_ref = this.dbref.push(this.roomsref);

        let obj = this.draw({
            rid: new_ref.key(),
            room_name: 'Room-' + this.rooms.length,
            x: 0,
            y: 0,
            width: 200,
            height: 150
        }, 0);

        this.dbref.set(new_ref, {
            rid: new_ref.key(),
            uid: auth.currentUser.uid,
            room_name: obj.getData('room_name'),
            width: obj.width,
            height: obj.height,
            x: obj.x,
            y: obj.y
        })
        .then(()=>{
            this.canvas.add(obj);
            this.rooms.push(obj);
            console.log('Successfully created a room!');
        })
        .catch((error)=>{
            obj.destroy();//basically rollback
            console.log(error.code);
            console.log(error.message);
        });
        //*/
    }

    //update room's data in db based on the room's position, size, and 'room_name'
    updateRoom(room){
        //update the room
        /*//old
        this.dbref.update(this.dbref.ref(this.roomsref, room.getData('room_id')), {
            room_name: room.getData('room_name'),
            x: room.x / this.scale,
            y: room.y / this.scale,
            width: room.width,
            height: room.height
        })
        .then(()=>{
            console.log('Change saved successfully');
        })
        .catch((error)=>{
            //----------------WIP---------------
            //redraw, query the room's data and edit room back to how it is in the database
            console.log(error.code);
            console.log(error.message);
        });
        //*/
    }

    //--------------------------WIP----------------------------
    removeRoom(obj){
        //remove the obj, query to remove from db, remove connection
    }
    
    //return room by id, null if not found
    findRoomByID(id){
        let target = null; 

        for(let i = 0; i < this.rooms.length; i++){
            if(this.rooms[i].getData('room_id') == id){
                target = this.rooms[i];
                break;
            }
        }

        return target;
    }

    //make and return a rectangle representing a room in database
    draw(data, depth){
        let room = this.scene.add.container(data.x * this.scale, data.y * this.scale)
            .setDepth(depth)
            .setData('room_id', data.room_id)
            .setData('room_name', data.room_name)
            .setData('devices', []);
        let rectangle = this.scene.add.rectangle(0, 0, data.width, data.height, this.fill_color, 0.7)
            .setStrokeStyle(2, this.stroke_color)
            .setScale(this.scale);
        let label = this.scene.add.text(0, 0, data.room_name, {fontFamily: 'Arial', color: '#000000', fontSize: 30})
            .setOrigin(0.5)
            .setScale(this.scale);
        //auto rotate label upon creation, need to also be implemented during editing mode
        if(label.width > rectangle.width && rectangle.width < rectangle.height){
            label.setRotation(Math.PI / 2);
            label.setStyle({fixedWidth: rectangle.displayHeight});
        }
        else if(label.width > rectangle.width){
            label.setStyle({fixedWidth: rectangle.displayWidth});
        }

        room.add([rectangle, label]);
        return room;
    }

}