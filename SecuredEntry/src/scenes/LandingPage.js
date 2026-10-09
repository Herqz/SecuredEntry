import RoomManager from "../tools/RoomManager.js";
import DeviceManager from "../tools/DeviceManager.js";
import Test from "../tools/TestClass.js";

export class LandingPage extends Phaser.Scene {
    constructor() {
        super('LandingPage');
    }

    create() {
        // const variable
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
            label: {
                fontFamily: 'Arial',
                fontSize: 40,
                color: '#000000',
                align: 'left',
                fixedWidth: 340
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

        // Create game objects
        const canvas = this.add.container(this.HORIZON.center, this.VERTICAL.center);

        let room_manager = this.createRoomManager(canvas, 0xc7ffaf, 0x000000);
        //let test_rect = new Phaser.GameObjects.Rectangle(this, 0, 0, 200, 100, 0x000000).setStrokeStyle(4, 0xaaaaaa);
    }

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

}
