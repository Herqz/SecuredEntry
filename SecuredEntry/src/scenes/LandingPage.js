import RoomManager from "../tools/RoomManager.js";
import DeviceManager from "../tools/DeviceManager.js";
import Test from "../tools/TestClass.js";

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
            button: {
                fontFamily: 'Arial',
                fontSize: 36,
                color: '#ffffff',
                align: 'center',
                fontStyle: 'bold' 
            },
            input:{
                fontFamily: 'Arial',
                fontSize: 30,
                color: '#000000',
                align: 'left',
                fixedWidth: 320
            }
        }

        // GameObjects

        //contain the gameobjects that represent rooms and devices
        const canvas = this.add.container(this.HORIZON.center, this.VERTICAL.center + 50 * this.SCALE.y);

        //to control rooms and devices, WIP -> add, edit, delete
        let room_manager = this.createRoomManager(canvas, 0xc7ffaf, 0x000000);
        let device_manager = this.createDeviceManager(canvas, 0xaaaaaa, 0x000000);

        //navbar
        let navbar = this.createNavigationBar(0xd9d9d9, 0xd9d9d9, 0x000000, 0x00ffff);


        //Input Initialization

        this.buttonInteractionInit();


        //Signal to the default mode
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
            fill_color,
            stroke_color);
    }


    //----------------------GAME OBJECTS MAKER----------------------

    createNavigationBar(bar_color, btn_color, stroke_color, active_color){

        // Bar, to contain the tools/nav button

        let bar = this.add.rectangle(this.HORIZON.center, this.VERTICAL.start, this.DEFAULTCANVAS.x, 100, bar_color, 1)
            .setOrigin(0.5, 0)
            .setStrokeStyle(2, stroke_color)
            .setScale(this.SCALE.y);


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

        return; //container;
    }

    createHierarchyPanel(){
        let btn_toggle_panel;

        let panel;
        let panel_header;
        
        let content; //a container that store cards each representing a room
    }

    createViewControlPanel(){

    }

    createActivityPanel(){

    }

    createInspectorPanel(){
        //------------------------------------WIP------------------------------------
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



    //----------------------HELPER FUNCTION----------------------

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
}
