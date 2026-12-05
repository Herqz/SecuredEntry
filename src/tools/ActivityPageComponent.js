export default class ActivityPageComponent {
    //to use:
    //1. import it "import ActivityPageComponent from '../tools/ActivityPageComponent.js';"
    //2. create new object with this class "let activityPageComponent = ActivityPageComponent(scene);"
    //3. call CreateActivityPage() function "activityPageComponent.CreateActivityPage(...);"

    //function to create page
    //CreateActivityPage = null; //(xStart = this.xStart, xEnd = this.xEnd, yStart = this.yStart, yEnd = this.yEnd)

    //function to add logs
    //PushLog = null; //(timestamp = 'dd/mm/yyyy hh:mm:ss', rooms = 'meeting1, office', device = 'device_name1', state = 'open/closed')

    //set page activity (true: active; false: inactive) recursively, will hide root
    //setActive = null; //(activity = true)

    //recursive setActive, used in setActive. make the container in the parameter recursively setActive()
    //RecursiveSetActive = null; //(container, activity = true)


    //constructor, create this class with scene as context
    constructor(scene) {
        this.scene = scene;
        this.root = null; //encapsulate everything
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
        

/*
        //testing
        this.CreateActivityPage(scene.HORIZON.start, scene.HORIZON.end, scene.VERTICAL.center, scene.VERTICAL.end);
        this.PushLog();
        this.PushLog("15/05/2026 13:34:46", "meeting1", "window_meeting1_2", "Open");
        this.PushLog("15/05/2026 13:41:28", "meeting1, office", "door_office_meeting1_1", "Open");
        for (let i = 0; i < 30; i++) {
            this.PushLog();
        }
        this.PushLog("15/05/2026 13:41:28", "meeting1, office", "door_office_meeting1_1", "Open");
        this.setActive(false);
//*/
    }

    //create content/activity panel by calling this function
    CreateActivityPage = function (xStart = this.xStart, xEnd = this.xEnd, yStart = this.yStart, yEnd = this.yEnd) { //xStart for horizontal start, xEnd = horizontal end, yStart for vertical start and yEnd for vertical end. (basically define the border boundary/edge)
        //initialize
        let scope = this.scene;
        this.root = scope.add.container(0, 0); //uses world coordinate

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
        this.root.add(bg);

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
        this.root.add(border);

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
        let frame = scope.add.rectangle(
            this.frameShape.x,
            this.frameShape.y,
            this.frameShape.width,
            this.frameShape.height,
            0xffffff)
            .setOrigin(0,0);
        this.heightThreshold = frame.height;
        this.root.add(frame);

        //create the mask (to use the mask: "gameobject.setMask(this.mask);")
        this.mask = this.frameShape.createGeometryMask();


        //create the frame container
        this.frameContainer = scope.add.container(this.frameShape.x, this.frameShape.y);
        this.root.add(this.frameContainer);

        //mask the frame container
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
        this.root.add(this.scrollBar);

    };

    //function for pushing activity log into the content
    PushLog = function (timestamp = 'dd/mm/yyyy hh:mm:ss', rooms = 'meeting1, office', device = 'device_name1', state = 'open/closed') {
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
            .setFontFamily('"arial"')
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
    };



    //function to set activity of component
    setActive = function(activity = true) {
        //set root activity
        this.RecursiveSetActive(this.root, activity);
        //hide root
        this.root.setVisible(activity);
    };



    //function to set activity of component
    setDepth = function(depth = 0) {
        //set root activity
        this.RecursiveSetDepth(this.root, depth);
    };


    //scroll bar
    UpdateScrollbar() {
        //
    }

    //private function ===============================================================================================================================================================

    RecursiveSetActive(container, activity = true) {
        //set all
        for (let i = 0; i < container.getAll().length; i++) {
            //if it's a container, recurr it
            if (container.getAll()[i].type === "Container") {
                //recurr it
                this.RecursiveSetActive(container.getAll()[i], activity);
            }
            //if it's not, set it
            else {
                container.getAll()[i].setActive(activity);
            }
            //as a container, set itself at the end
            container.setActive(activity);
        }
    }

    RecursiveSetDepth(container, depth = 0) {
        //set all
        for (let i = 0; i < container.getAll().length; i++) {
            //if it's a container, recurr it
            if (container.getAll()[i].type === "Container") {
                //recurr it
                this.RecursiveSetDepth(container.getAll()[i], depth);
            }
            //if it's not, set it
            else {
                container.getAll()[i].setDepth(depth);
            }
            //as a container, set itself at the end
            container.setDepth(depth);
        }
    }

}