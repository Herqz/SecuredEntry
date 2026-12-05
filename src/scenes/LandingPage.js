import RoomManager from "../tools/RoomManager.js";
import DeviceManager from "../tools/DeviceManager.js";
import ActivityPageComponent from "../tools/ActivityPageComponent.js";
import ActivityPanelComponent from "../tools/ActivityPanelComponent.js";
import { backend } from '../tools/BackendServerApi.js';

export class LandingPage extends Phaser.Scene {
    constructor() {
        super('LandingPage');
    }

    create() {
        // Constant Variable
        this.HORIZON = {
            start: 0,
            center: this.game.canvas.width / 2,
            end: this.game.canvas.width
        };

        this.VERTICAL = {
            start: 0,
            center: this.game.canvas.height / 2,
            end: this.game.canvas.height
        };

        this.DEFAULTCANVAS = {
            x: 1920,
            y: 1080
        };

        this.SCALE = {
            x: this.HORIZON.end / this.DEFAULTCANVAS.x,
            y: this.VERTICAL.end / this.DEFAULTCANVAS.y
        };

        this.TEXTSTYLE = {
            navbar: {
                fontFamily: 'Arial',
                fontSize: 30,
                color: '#000000',
                fontStyle: '',
                align: 'center'
            },
            panel_header: {
                fontFamily: 'Arial',
                fontSize: 30,
                color: '#000000'
            },
            panel_content: {
                fontFamily: 'Arial',
                fontSize: 18,
                color: '#000000'
            }
        }

        // GameObjects

        //contain the gameobjects that represent rooms and devices
        const canvasRooms = this.add.container(this.HORIZON.center, this.VERTICAL.center + 50 * this.SCALE.y).setDepth(0);
        const canvasDevices = this.add.container(this.HORIZON.center, this.VERTICAL.center + 50 * this.SCALE.y).setDepth(1);

        //gripping the room_manager and device_manager
        let room_manager;
        let device_manager;

        //populate room's devices after room and device manager finished loading 
        this.onManagerFinishedLoading(2, ()=>{
            this.populateRoomWithDevices(room_manager, device_manager);
            this.populateDeviceWithRooms(room_manager, device_manager);
        })

        //to control rooms and devices, WIP -> add, edit, delete
        room_manager = this.createRoomManager(canvasRooms, 0xc7ffaf, 0x000000);
        device_manager = this.createDeviceManager(canvasDevices, 0x32c2ff, 0x000000);

        //navbar
        let navbar = this.createNavigationBar(0xd9d9d9, 0xd9d9d9, 0x000000, 0x00ffff);

        //hierarchy panel
        let hierarchy_panel = this.createHierarchyPanel(room_manager, 0xff914d);

        //activity page need device populated with rooms
        this.events.on('populatedadevice', (status)=>{
            if(status){
                this.createActivityPage(device_manager);//new
            }
        });

        this.createActivityPanel();


        // Input Initialization

        this.buttonInteractionInit();


        // Reaction


        // Signal to the default mode
        this.events.emit('view_mode');
    }


    //----------------------DATA MANAGER----------------------

    //upon initiation, populate canvas with gameobjects. 
    //have array prop .rooms, room contain .getData() for room_id and room_name
    createRoomManager(canvas, fill_color, stroke_color){
        return new RoomManager(
            this, 
            this.registry.get('auth'), 
            this.registry.get('database'), 
            this.registry.get('dbref'), 
            canvas,
            this.SCALE.y,
            fill_color,
            stroke_color);
    }

    //upon initiation, populate canvas with gameobjects. 
    //have array prop .devices, device contain .getData() for device_id, device_name, device_type, and state
    createDeviceManager(canvas, fill_color, stroke_color){
        return new DeviceManager(
            this,
            this.registry.get('auth'),
            this.registry.get('database'),
            this.registry.get('dbref'),
            canvas,
            this.SCALE.y,
            fill_color,
            stroke_color);
    }


    //----------------------GAME OBJECTS MAKER----------------------

    createNavigationBar(bar_color, btn_color, stroke_color, active_color){

        // Bar, to contain the tools/nav button

        let bar = this.add.rectangle(this.HORIZON.center, this.VERTICAL.start, this.DEFAULTCANVAS.x, 100, bar_color, 1)
            .setOrigin(0.5, 0)
            .setStrokeStyle(2, stroke_color)
            .setScale(1, this.SCALE.y);


        // Buttons

        //btn to go view mode
        let btn_view = this.add.rectangle(85 * this.SCALE.y, 50 * this.SCALE.y, 134, 64, btn_color, 1)
            .setStrokeStyle(2, stroke_color)
            .setScale(this.SCALE.y)
            .setData('click_callback', ()=>{
                this.events.emit('view_mode');//WIP enforce unsaved change to be saved first
            })
            .setData('hover_callback', ()=>{
                //what to do when hover
            });
        let label_view = this.add.text(btn_view.x, btn_view.y, 'View', this.TEXTSTYLE.navbar)
            .setOrigin(0.5)
            .setScale(this.SCALE.y);
    
        //btn to go activity mode
        let btn_activity = this.add.rectangle(btn_view.x + btn_view.displayWidth / 2 + 104 * this.SCALE.y, btn_view.y, 172, 64, btn_color, 1)
            .setStrokeStyle(2, stroke_color)
            .setScale(this.SCALE.y)
            .setData('click_callback', ()=>{
                this.events.emit('activity_mode');//WIP enforce unsaved change to be saved first
            })
            .setData('hover_callback', ()=>{
                //what to do when hover
            });
        let label_activity = this.add.text(btn_activity.x, btn_activity.y, 'Activity', this.TEXTSTYLE.navbar)
            .setOrigin(0.5)
            .setScale(this.SCALE.y);
        
        //btn to go edit mode
        let btn_edit = this.add.rectangle(btn_activity.x + btn_activity.displayWidth / 2 + 85 * this.SCALE.y, btn_view.y, 134, 64, btn_color, 1)
            .setStrokeStyle(2, stroke_color)
            .setScale(this.SCALE.y)
            .setData('click_callback', ()=>{
                this.events.emit('edit_mode');//WIP enforce unsaved change to be saved first
            })
            .setData('hover_callback', ()=>{
                //what to do when hover
            });
        let label_edit = this.add.text(btn_edit.x, btn_edit.y, 'Edit', this.TEXTSTYLE.navbar)
            .setOrigin(0.5)
            .setScale(this.SCALE.y);


        // Behaviour / Reaction

        //button interactable
        this.buttonInteraction([btn_view, label_view]);
        this.buttonInteraction([btn_activity, label_activity]);
        this.buttonInteraction([btn_edit, label_edit]);

        //view mode
        this.events.on('view_mode', ()=>{
            //view button's reaction
            this.navButtonBehaviour(btn_view, label_view, true, active_color, 'bold');

            //activity button's reaction
            this.navButtonBehaviour(btn_activity, label_activity, false, btn_color, '');

            //edit button's reaction
            this.navButtonBehaviour(btn_edit, label_edit, false, btn_color, '');
        });

        //activity mode
        this.events.on('activity_mode', ()=>{
            //view button's reaction
            this.navButtonBehaviour(btn_view, label_view, false, btn_color, '');

            //activity button's reaction
            this.navButtonBehaviour(btn_activity, label_activity, true, active_color, 'bold');

            //edit button's reaction
            this.navButtonBehaviour(btn_edit, label_edit, false, btn_color, '');
        });

        //edit mode
        this.events.on('edit_mode', ()=>{
            //view button's reaction
            this.navButtonBehaviour(btn_view, label_view, false, btn_color, '');

            //activity button's reaction
            this.navButtonBehaviour(btn_activity, label_activity, false, btn_color, '');

            //edit button's reaction
            this.navButtonBehaviour(btn_edit, label_edit, true, active_color, 'bold');
        });


        // Contain then return

        //containing ui element
        let container = this.add.container(0, 0, [
            btn_view, label_view, 
            btn_activity, label_activity, 
            btn_edit, label_edit]);

        return container; //container;
    }

    //room manager to access the array of room
    createHierarchyPanel(room_manager, panel_color){
        //variable for toggle panel
        let hidden = false;

        let btn_toggle_panel = this.add.rectangle(this.HORIZON.start + 455 * this.SCALE.y, this.VERTICAL.center - 405 * this.SCALE.y, 70, 70, panel_color, 0.7)
            .setStrokeStyle(2, 0x000000)
            .setScale(this.SCALE.y)
            .setInteractive()
            .setData('click_callback', ()=>{
                if(hidden){
                    //show panel
                    hierarchy_panel.setX(hierarchy_panel.x + 421 * this.SCALE.y);
                }
                else{
                    //hide panel
                    hierarchy_panel.setX(hierarchy_panel.x - 421 * this.SCALE.y);
                }
                hidden = !hidden;
            })
            .setData('hover_callback', ()=>{
                console.log('hover hide hierarchy toggle');
            });

        //panel
        let panel = this.add.rectangle(this.HORIZON.start + 210 * this.SCALE.y, this.VERTICAL.center + 50 * this.SCALE.y, 420, 980, panel_color, 0.7)
            .setStrokeStyle(2, 0x000000)
            .setScale(this.SCALE.y);

        //header
        let panel_header = this.add.rectangle(panel.x, panel.y - 450 * this.SCALE.y, 400, 60, 0xffffff, 1)
            .setStrokeStyle(2, 0x000000)
            .setScale(this.SCALE.y);
        let panel_header_label = this.add.text(panel.x, panel.y - 450 * this.SCALE.y, 'Hierarchy Panel', this.TEXTSTYLE.panel_header)
            .setOrigin(0.5)
            .setScale(this.SCALE.y);
        
        //content, a container that store cards each representng a room (and devices if room.data.has('devices') returns true)
        let content = this.add.container(panel.x - 8 * this.SCALE.y, panel.y - 392 * this.SCALE.y);
        

        // Behaviour/Reaction

        //hide toggle input
        this.buttonInteraction([btn_toggle_panel]);

        //populate content
        this.events.on('populatedaroom', (status)=>{
            if(status){
                this.populateHierarchyContent(room_manager.rooms, content);
            }
        });

        //view modes
        this.events.on('view_mode', ()=>{
            hierarchy_panel.setVisible(true);
        });

        //activity modes
        this.events.on('activity_mode', ()=>{
            hierarchy_panel.setVisible(false);
        });

        //edit modes
        this.events.on('edit_mode', ()=>{
            hierarchy_panel.setVisible(true);
        });


        // Packaging out

        let hierarchy_panel = this.add.container(0, 0, [
            btn_toggle_panel, panel, 
            panel_header, panel_header_label,
            content]);

        return hierarchy_panel
    }

    //create room card for hierarchy panel, rooms is an array of gameobject (same gameobject as in canvas), container = container to populate (content)
    populateHierarchyContent(rooms, container){
        //create card based on room in rooms
        let previous_card = null;
        for(let i = 0; i < rooms.length; i++){
            //simplification
            let room = rooms[i];
            let devices = room.getData('devices');
            let distance = devices.length * 36 * this.SCALE.y;

            //toggle variable for click callback
            let open = false;

            //card creation
            let panel = this.add.rectangle(0, 0, 364, 36, 0xffffff, 1)
                .setStrokeStyle(2, 0x000000)
                .setScale(this.SCALE.y)
                .setInteractive()
                .setData('click_callback', ()=>{
                    if(open){
                        //minimize
                        device_cards.setVisible(false);
                        card.emit('come', distance);
                    }
                    else{
                        //expand
                        device_cards.setVisible(true);
                        card.emit('move', distance);
                    }

                    open = !open;
                })
                .setData('hover_callback', ()=>{
                    console.log('hover ' + room.getData('room_name'));
                });
            let label = this.add.text((9 * this.SCALE.y) - panel.displayWidth / 2, 0, '>' + room.getData('room_name'), this.TEXTSTYLE.panel_content)
                .setOrigin(0, 0.5)
                .setScale(this.SCALE.y)
                .setInteractive();
            let device_cards = this.add.container(0, 36 * this.SCALE.y)
                .setVisible(false);
            let card = this.add.container(0, i * 36 * this.SCALE.y, [panel, label, device_cards]);

            //if room have device, create the devices as cards and save them in the device_cards container
            for(let j = 0; j < devices.length; j++){
                let device = devices[j];

                //device card
                let device_panel = this.add.rectangle(0, 0, 344, 36, 0xffffff, 1)
                    .setStrokeStyle(2, 0x000000)
                    .setScale(this.SCALE.y);
                let device_label = this.add.text((9 * this.SCALE.y) - device_panel.displayWidth / 2, 0, device.getData('device_name'), this.TEXTSTYLE.panel_content)
                    .setOrigin(0, 0.5)
                    .setScale(this.SCALE.y);
                let device_card = this.add.container(10 * this.SCALE.y, j * 36 * this.SCALE.y, [device_panel, device_label]);

                device_cards.add(device_card)
            }

            // Behaviour
            this.buttonInteraction([panel, label]);

            if(previous_card != null){
                //previous card asked for space, this card move and tells the next card to follow up
                previous_card.on('move', (distance)=>{
                    card.setY(card.y + distance);
                    card.emit('move', distance);
                });

                //previous card asked to get closer, this card move and tells the next card to follow up
                previous_card.on('come', (distance)=>{
                    card.setY(card.y - distance);
                    card.emit('come', distance);
                });
            }

            //set previous card in case previous card got clicked and this card have to move
            previous_card = card;
            
            container.add(card);
        }
    }

    createViewControlPanel(){

    }

    createActivityPanel(){
        //let activity_panel_component = new ActivityPanelComponent(this); 

        //
        //activity_panel_component.CreateActivityPanel(this.HORIZON.end - 210 * this.SCALE.y, this.VERTICAL.center - 180 * this.SCALE.y, 420 * this.SCALE.y, 620 * this.SCALE.y)
    }

    createInspectorPanel(){
        //------------------------------------WIP------------------------------------
    }

    //doesnt return the gameobject
    createActivityPage(device_manager){
        //check if user is logged in
        if(backend.idToken === null) return;

        //tools to make the activity page
        let activity_page_component = new ActivityPageComponent(this);

        //create activity_page
        activity_page_component.CreateActivityPage(this.HORIZON.start, this.HORIZON.end, this.VERTICAL.start + 100 * this.SCALE.y, this.VERTICAL.end)
        
        //open connection for log SSE via ListenLogUpdate
        console.log('connecting to log SSE');
        let asdf = 0;
        backend.ListenLogUpdate(function(logData) {
            //each log component is called here
            
            //get device
            const device = device_manager.findDeviceByID(logData.device_id);
            //get related rooms (array)
            const rooms_related = device.getData('rooms');

            //build string for rooms
            let string = '';
            for(let i = 0; i < rooms_related.length; i++){
                if(i != 0){
                    string = string + ', ';
                }
                string = string + rooms_related[i].getData('room_name');
            }

            //add the log
            activity_page_component.PushLog(
                logData.timestamp, 
                string, 
                device.getData('device_name'), 
                logData.state);
        });

        /*//old
        if(this.registry.get('auth').currentUser == null) return;
        //simplification
        let dbref = this.registry.get('dbref');
        let user_log_ref = dbref.ref(this.registry.get('database'), 'logs/' + this.registry.get('auth').currentUser.uid);
        
        //tools to make the activity page
        let activity_page_component = new ActivityPageComponent(this);

        //create activity_page
        activity_page_component.CreateActivityPage(this.HORIZON.start, this.HORIZON.end, this.VERTICAL.start + 100 * this.SCALE.y, this.VERTICAL.end)
        
        //live data for 50 most recent log then monitor for new log
        let query = dbref.query(user_log_ref, dbref.orderByKey(), dbref.limitToLast(50))
        dbref.onChildAdded(query, (snapshot)=>{
            let data = snapshot.val();

            let device = device_manager.findDeviceByID(data.device_id);
            let rooms_related = device.getData('rooms');

            //build string for related rooms
            let string = '';
            for(let i = 0; i < rooms_related.length; i++){
                if(i != 0){
                    string = string + ', ';
                }
                string = string + rooms_related[i].getData('room_name');
            }

            activity_page_component.PushLog(
                data.timestamp, 
                string, 
                device.getData('device_name'), 
                data.state);
        });
        //*/


        //Behavior
        
        //set depth
        activity_page_component.setDepth(10);

        //default mode
        activity_page_component.setActive(false);

        //view modes
        this.events.on('view_mode', ()=>{
            activity_page_component.setActive(false);
        });

        //activity modes
        this.events.on('activity_mode', ()=>{console.log('appear!');
            activity_page_component.setActive(true);
        });

        //edit modes
        this.events.on('edit_mode', ()=>{
            activity_page_component.setActive(false);
        });



        return activity_page_component;
    }


    //----------------------INPUTS----------------------

    //click Listener, let the clickable gameobject react
    buttonInteractionInit(){
        this.input.on('pointerup', (pointer, obj)=>{
            this.events.emit('clicked', obj);
        });
        this.input.on('pointerover', (pointer, obj)=>{
            this.events.emit('hovered', obj);
        });
    }

    //buttonInteraction != focusable, array of obj = [obj, any, ...] that makes btn, obj must contain click & hover callback
    buttonInteraction(array_of_obj){
        this.events.on('clicked', (clicked_obj)=>{
            let isClicked = false;
            for(let i = 0; i < array_of_obj.length; i++){
                if(clicked_obj.includes(array_of_obj[i])){
                    isClicked = true;
                    break;
                }
            }
            if(isClicked){array_of_obj[0].getData('click_callback')();}
        });
        this.events.on('hovered', (hovered_obj)=>{
            let isHovered = false;
            for(let i = 0; i < array_of_obj.length; i++){
                if(hovered_obj.includes(array_of_obj[i])){
                    isHovered = true;
                    break;
                }
            }
            if(isHovered){array_of_obj[0].getData('hover_callback')();}
        });
    }



    //----------------------FUNCTION----------------------

    // Templating nav button ui behaviour, active means this btn was pressed, set btn fillstyle to color, set txt style to bold ('bold') or not bold ('')
    navButtonBehaviour(btn, label, active, color, style){
        if(active){
            //disable input on already active mode
            btn.disableInteractive();
            label.disableInteractive();
        }
        else{
            btn.setInteractive();
            label.setInteractive();
        }

        //set btn color and label boldness (or remove boldness by setting fontStyle to '')
        btn.setFillStyle(color);
        label.setStyle({fontStyle: style});
    };

    //populate room with related device, called in onManagerFinishedLoading, also emit 'populatedaroom' with status argument (true for complete)
    populateRoomWithDevices(room_manager, device_manager){
        //simplification
        let rooms = room_manager.rooms;
        let dbref = this.registry.get('dbref');

        //old
        //let room_device_links_ref = dbref.ref(this.registry.get('database'), 'room_device_links');

        //room counter (used to detect whether all backend GetRdlinksByRoomId asyncronous function is all done)
        let roomCounter = 0;

        //each room
        for(let i = 0; i < rooms.length; i++){
            //preparation for callback
            const context = this;
            const room = rooms[i]
            const room_id = room.getData('room_id');
            
            //get rdlink by room id
            backend.GetRdlinksByRoomId(room_id).then(function(response) {
                //check for error message
                if (response.message !== undefined) {
                    //error found
                    console.log('Error: ', response.message);
                    //exit callback
                    return;
                }console.log(response);

                //otherwise, data is defined and contains array
                //get each rdlinks and push device to room's getData('devices') 
                response.data.forEach(function(rdlink) {
                    //get device
                    const device = device_manager.findDeviceByID(rdlink.device_id);
                    //when device is found
                    if (device !== null) {
                        //insert device to room object
                        room.getData('devices').push(device);
                    }
                });

                //one room populating is done
                roomCounter++;
                //emit event
                context.events.emit('populatedaroom', (roomCounter) == rooms.length);
            });

            /*//old
            let query = dbref.query(room_device_links_ref, dbref.orderByChild('room_id'), dbref.equalTo(room_id));

            dbref.get(query).then((snapshot)=>{
                if(snapshot.exists()){
                    snapshot.forEach((child_snapshot)=>{
                        let room_device_link = child_snapshot.val();
                        let device = device_manager.findDeviceByID(room_device_link.device_id);
                        
                        //findDeviceByID return device or null
                        if(device != null){
                            rooms[i].getData('devices').push(device);
                        }
                    });
                }
                //tell when finished populating a room, arg false when not all room are populated
                this.events.emit('populatedaroom', (i + 1) == rooms.length);
            })
            .catch((error)=>{
                console.log(error.code);
                console.log(error.message);
            });
            //*/
        }
    }

    //just like populateRoomWithDevices
    populateDeviceWithRooms(room_manager, device_manager){
        //simplification
        const context = this;
        let devices = device_manager.devices;
        let dbref = this.registry.get('dbref');

        //old
        //let room_device_links_ref = dbref.ref(this.registry.get('database'), 'room_device_links');

        //device counter
        let deviceCounter = 0;

        //for each device
        for(let i = 0; i < devices.length; i++){
            const device = devices[i]
            const device_id = device.getData('device_id');

            //call rdlink by device id
            backend.GetRdlinksByDeviceId(device_id).then(function(response) {
                //check for error
                if (response.message !== undefined) {
                    //console log the error
                    console.log('Error: ', response.message);
                    //exit function
                    return;
                }

                //otherwise, data is defined and contains an array
                response.data.forEach(function(rdlink) {
                    //get room
                    const room = room_manager.findRoomByID(rdlink.room_id);
                    
                    //if room is found
                    if (room !== null) {
                        //insert room object into device's list of rooms
                        device.getData('rooms').push(room);
                    }
                });

                //device populating is done, increase couter
                deviceCounter++;
                //emit event
                context.events.emit('populatedadevice', (deviceCounter) == devices.length);
                console.log('Event: populatedadevice', (deviceCounter) == devices.length)
            });

            /*//old
            let query = dbref.query(room_device_links_ref, dbref.orderByChild('device_id'), dbref.equalTo(device_id));

            dbref.get(query).then((snapshot)=>{
                if(snapshot.exists()){
                    snapshot.forEach((child_snapshot)=>{
                        let room_device_link = child_snapshot.val();
                        let room = room_manager.findRoomByID(room_device_link.room_id);

                        if(room != null){
                            devices[i].getData('rooms').push(room);
                        }
                    });
                }
                //tell when finished populating a device, arg false when not all room are populated
                this.events.emit('populatedadevice', (i + 1) == devices.length);
            })
            .catch((error)=>{
                console.log(error.code);
                console.log(error.message);
            });
            //*/
        }
    }

    //detects when manager finished loading devices/rooms, called preferably right before manager's instantiation. used to notify populateRoomWithDevices
    onManagerFinishedLoading(manager_amount, callback){
        let manager_finished = 0;

        this.events.on('finishedloadingdevices', ()=>{
            manager_finished ++;
            if(manager_finished == manager_amount){
                callback();
            }
        });

        this.events.on('finishedloadingrooms', ()=>{
            manager_finished ++;
            if(manager_finished == manager_amount){
                callback();
            }
        });
    }
}
