export default class ActivityPageComponent {
    //this class is used by:
    //importing: 'import ActivityPageComponent from "../tools/ActivityPageComponent.js";'
    //create object: 'let activityPageComponent = ActivityPageComponent(scene);'
    //call function: 'activityPageComponent.CreateActivityPage(...)';

    //constructor, create this class with scene as context
    constructor(scene) {
        this.scene = scene;
        this.frameShape = null;
        this.mask = null;
        this.content = null;
        this.cursor = null;
        
        this.CreateActivityPage(scene.HORIZON.start, scene.HORIZON.end, scene.VERTICAL.center, scene.VERTICAL.end);
    }

    //create content/activity panel by calling this function
    CreateActivityPage (xStart, xEnd, yStart, yEnd) { //xStart for horizontal start, xEnd = horizontal end, yStart for vertical start and yEnd for vertical end. (basically define the border boundary/edge)
        //initialize
        let scope = this.scene;

        //layout setting
        let margin = 12;
        let padding = 5;
        let bgColor = 0xffffff;
        let borderColor = 0x000000;
        let borderThickness = 2;
        let borderRounded = 0;

        //create bg
        let bg = scope.add.rectangle(
            xStart,
            yStart,
            xEnd - xStart,
            yEnd - yStart,
            bgColor,
            1
            )
            .setOrigin(0,0)
            .setDepth(0);
        //create border
        let border = scope.add.rectangle(
            bg.x + margin,
            bg.y + margin,
            bg.width - margin * 2,
            bg.height - margin * 2,
            0xffffff,
            0
            )
            .setOrigin(0, 0)
            .setRounded(borderRounded)
            .setStrokeStyle(borderThickness, borderColor, 1)
            .setDepth(2);
        //create a shape to be used for mask
        let frameShape = scope.add.rectangle(
            border.x + padding,
            border.y + padding,
            border.width - 2 * padding,
            border.height - 2 * padding,
            0x00ff00,
            1
            )
            .setOrigin(0,0)
            .setVisible(false);
        //create frame for hitbox of scroll behaviour
        let frame = scope.add.rectangle(frameShape.x, frameShape.y, frameShape.width, frameShape.height, 0x00ff00)
            .setOrigin(0,0);
        //create the mask (to use the mask: "gameobject.setMask(this.mask);")
        this.mask = new Phaser.Display.Masks.BitmapMask(scope, frameShape);


        //create content
        this.content = scope.add.container(frameShape.x, frameShape.y).setDepth(1);
        this.content.setMask(this.mask);


        //set the cursor that represent the position for the next instantiation
        this.cursor = {
            x: 0,
            y: 0
        };


        //set scroll behaviour
        frame.setData('target', this.content);
        frame.on("wheel", function(pointer, dx, dy, dz, event) {
            console.log('frame.on.wheel called');
            
            //get target
            let target = this.getData('target');
            
            //scroll effect
            target.setPosition(target.x, target.y - dy);
        });

        frame.setAlpha(0.1); //make it invisible
        frame.setVisible(true); //render it to make it interactable
        frame.setInteractive();


        //testing adding log
        this.PushLog();
        this.PushLog("15/05/2026 13:34:46", "meeting1", "window_meeting1_2", "Open");
        this.PushLog("15/05/2026 13:41:28", "meeting1, office", "door_office_meeting1_1", "Open");

    }

    //function for pushing activity log into the content
    PushLog(timestamp = 'dd/mm/yyyy hh:mm:ss', rooms = 'meeting1, office', device = 'device_name1', state = 'open/closed') {
        //initialize
        let scope = this.scene;
        //setting
        let gapBetweenLine = 3; //in pixel

        //create the text object
        let log = scope.add.text(
            this.cursor.x,
            this.cursor.y,
            ">[" + timestamp + "] [room: " + rooms + "] (device: " + device + "): " + state
            )
            .setOrigin(0,0)
            .setFontSize(18)
            .setFontFamily('"calibri"')
            .setAlign("left")
            .setFill("#000000")
            .setStroke("#000000", 0)
            .setResolution(2)
            .setDepth(1);
        
        //add to content
        this.content.add(log);

        //move the cursor
        this.cursor.y += (log.height + gapBetweenLine);
    }


    //private function ===============================================================================================================================================================


}