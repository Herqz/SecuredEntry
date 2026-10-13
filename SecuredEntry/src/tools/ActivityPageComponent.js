export default class ActivityPageComponent {
    //this class is used by:
    //importing: 'import ActivityPageComponent from "../tools/ActivityPageComponent.js";'
    //create object: 'let activityPageComponent = ActivityPageComponent(scene);'
    //call function: 'activityPageComponent.CreateActivityPage(...)';

    //constructor, create this class with scene as context
    constructor(scene) {
        this.scene = scene;
        this.frameShape = null; //used for bitmap masking
        this.mask = null;
        this.frameContainer = null; //hold this.content
        this.content = null; //hold the component
        this.cursor = null;
        this.heightThreshold = null;
        this.overflow = false;
        this.scrollBar = null;

        this.xStart = scene.HORIZON.start;
        this.xEnd = scene.HORIZON.end;
        this.yStart = scene.VERTICAL.center;
        this.yEnd = scene.VERTICAL.end;
        
        //this.CreateActivityPage(scene.HORIZON.start, scene.HORIZON.end, scene.VERTICAL.center, scene.VERTICAL.end);
    }

    //create content/activity panel by calling this function
    CreateActivityPage (xStart = this.xStart, xEnd = this.xEnd, yStart = this.yStart, yEnd = this.yEnd) { //xStart for horizontal start, xEnd = horizontal end, yStart for vertical start and yEnd for vertical end. (basically define the border boundary/edge)
        //initialize
        let scope = this.scene;

        //layout setting
        let margin = 12;
        let padding = 0;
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
        this.frameShape = scope.add.rectangle(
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
        let frame = scope.add.rectangle(this.frameShape.x, this.frameShape.y, this.frameShape.width, this.frameShape.height, 0xffffff)
            .setOrigin(0,0);
        this.heightThreshold = frame.height;
        //create the mask (to use the mask: "gameobject.setMask(this.mask);")
        this.mask = this.frameShape.createGeometryMask();


        //create the frame container
        this.frameContainer = scope.add.container(this.frameShape.x, this.frameShape.y);
        this.frameContainer.setMask(this.mask);

        //create the content container and put to frame container
        this.content = scope.add.container(0, 0).setDepth(1);
        this.frameContainer.add(this.content);


        //set the cursor that represent the position for the next instantiation
        this.cursor = {
            x: 0,
            y: 0
        };


        //set scroll behaviour
        frame.setData('classRef', this);
        frame.on("wheel", function(pointer, dx, dy, dz, event) {
            console.log('frame.on.wheel called');
            
            //get classRef
            let classRef = this.getData('classRef');
            //get target
            let target = classRef.content;

            //scroll effect
            target.setPosition(target.x, target.y - dy);

            //limiter for scroll effect
            if (dy < 0) {
                //limit 'scroll upward'
                if (target.y > 0) {
                    //push scroll to limit
                    target.setPosition(target.x, 0);
                    //exit function
                    return;
                }
            }
            else {
                //limit 'scroll downward'
                if (target.y < classRef.cursor.y - classRef.heightThreshold) {
                    //push scroll to limit
                    if (classRef.overflow) target.setPosition(target.x, -(classRef.cursor.y - classRef.heightThreshold));
                    //exit function
                    return;
                }
            }
        });

        frame.setAlpha(0.1); //make it invisible
        frame.setVisible(true); //render it to make it interactable
        frame.setInteractive();

        //create scrollbar (invisible)
        this.scrollBar = scope.add.rectangle(
            frame.x + frame.width - 10,
            frame.y,
            5,
            100,
            0x333333
            )
            .setVisible(false);


        //testing adding log
        this.PushLog();
        this.PushLog("15/05/2026 13:34:46", "meeting1", "window_meeting1_2", "Open");
        this.PushLog("15/05/2026 13:41:28", "meeting1, office", "door_office_meeting1_1", "Open");
        for (let i = 0; i < 30; i++) {
            this.PushLog();
        }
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
            .setPadding(3)
            .setFixedSize(this.frameShape.width, 0)
            .setResolution(2)
            .setDepth(1);
        
        //add to content
        this.content.add(log);

        //move the cursor
        this.cursor.y += (log.height + gapBetweenLine);

        //update overflow status
        if (this.cursor.y - this.heightThreshold > 0) {
            //overflow = true
            this.overflow = true;
            //update pos of content so that it will show the newest log
            this.content.setPosition(this.content.x, -(this.cursor.y - this.heightThreshold));
        }

        //show scroll bar
        if (this.overflow && this.scrollBar.visible) {
            //show scrollBar
        }
    }



    //scroll bar
    UpdateScrollbar() {
        //
    }

    //private function ===============================================================================================================================================================


}