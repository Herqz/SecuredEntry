export default class ActivityPanelComponent {
    //to use this:
    //1. import it "import ActivityPanelComponent from '../tools/ActivityPanelComponent.js';"
    //2. create new object with this class "let activityPanelComponent = ActivityPanelComponent(this);"
    //3. run CreateActivityPanel() function (you can insert "x, y, width, height, originX, originY")


    //function to create the component, returns class reference that creates the component
    //CreateActivityPanel = null; //(x = this.x, y = this.y, width = this.width, height = this.height, originX = this.originX, originY = this.originY)

    //function to add a log
    //PushLog = null; //(timestamp = "dd/mm/yyyy hh:mm:ss", device = "device1", state = "open"/"closed")
    
    //function to set position of the component
    //setPosition = null; //(x = this.x, y = this.y)
    
    //function to set origin of the component
    //setOrigin = null; //(x = this.xOrigin, y = this.yOrigin)
    
    //function to reflect origin onto the component (this get called automatically from setOrigin method)
    //UpdateOrigin = null;



    //constructor
    constructor (scene) {
        let scope = scene;
        //attribute
        this.classRef = this;
        this.scene = scene;
        this.root = null; //root container
        this.object = null; //object container (relative positioning from root)
        this.textSelection = null; //the text object that holds the selected room's name or device's name
        this.mask = null; //to use: "rectangle.setMask(this.mask);"
        this.frameShape = null; //shape and position of mask
        this.frameContainer = null; //container that will be hit with mask
        this.content = null; //container that holds the logs
        this.cursor = null; //json containing x and y. represent spawn spot for the next log
        this.overflow = false; //if logs amount is more than frame's size: set to true

        //component attribute
        this.x = 0;
        this.y = 0;
        this.width = 420;
        this.height = 620;
        this.originX = 0.5; //0-1 float
        this.originY = 0.5; //0-1 float
        this.newLineGap = 3; //gap between new line when pushing a log into the panel
        
/*
        //testing
        this.CreateActivityPanel(scope.HORIZON.center, scope.VERTICAL.center).setOrigin(0.5, 0.5);
        this.PushLog('asdf', 'asdf', 'asdf', 'asdf');
        for (let i = 0; i < 0; i++) {
            this.PushLog();
        }
        this.PushLog('asdf', 'asdf', 'asdf', 'asdf');
//*/
    }

    //Creator function
    CreateActivityPanel = function (x = this.x, y = this.y, width = this.width, height = this.height, originX = this.originX, originY = this.originY) {
        let scope = this.scene;
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.originX = originX;
        this.originY = originY;

        //setting for layout
        let paddingBg = 10;
        let paddingText = 5;
        
        //set the root
        this.root = scope.add.container(x, y);
        this.object = scope.add.container(- width * originX, - height * originY);
        this.root.add(this.object);

        //create bg
        let bg = scope.add.rectangle(
            0,
            0, 
            width, 
            height, 
            0xff914d, 
            0.7)
            .setOrigin(0, 0)
            .setStrokeStyle(2, 0x000000);
        this.object.add(bg);

        //create the panel for header
        let panelHeader = scope.add.rectangle(
            bg.x + paddingBg,
            bg.y + paddingBg,
            width - paddingBg * 2,
            60,
            0xffffff,
            1
            )
            .setOrigin(0, 0)
            .setStrokeStyle(2, 0x000000);
        this.object.add(panelHeader);

        //create text object for header
        let textHeader = scope.add.text(
            panelHeader.x + panelHeader.width/2,
            panelHeader.y + panelHeader.height/2,
            "Activity Panel"
            )
            .setOrigin(0.5)
            .setFontSize(24)
            .setFontFamily('"arial"')
            .setAlign("center")
            .setFill("#000000")
            .setStroke("#000000", 0)
            .setResolution(1);
        this.object.add(textHeader);

        //create the selection
        let panelSelection = scope.add.rectangle(
            panelHeader.x,
            panelHeader.y + panelHeader.height + paddingBg,
            width - 2 * paddingBg,
            35,
            0xffffff,
            1
            )
            .setOrigin(0)
            .setStrokeStyle(2, 0x000000);
        this.object.add(panelSelection);

        this.textSelection = scope.add.text(
            panelSelection.x + paddingText,
            panelSelection.y + panelSelection.height/2,
            "Null"
            )
            .setOrigin(0, 0.5)
            .setFontSize(18)
            .setFontFamily('"arial"')
            .setAlign("left")
            .setFill("#000000")
            .setStroke("#000000", 0)
            .setFixedSize(panelSelection.width - paddingText * 2, 0)
            .setResolution(2);
        this.object.add(this.textSelection);

        //create the list
        //create the list bg
        let bgList = scope.add.rectangle(
            panelHeader.x,
            panelSelection.y + panelSelection.height + paddingBg,
            width - 2 * paddingBg,
            height - panelSelection.y - panelSelection.height - (2 * paddingBg),
            0xffffff,
            1
            )
            .setOrigin(0)
            .setStrokeStyle(2, 0x000000);
        this.object.add(bgList);

        //create list frame shape (for mask creation)
        this.frameShape = scope.add.rectangle(
            bgList.x + this.object.x + this.root.x,
            bgList.y + this.object.y + this.root.y,
            bgList.width,
            bgList.height,
            0x00ffff,
            1
            )
            .setOrigin(0)
            .setVisible(false);
        //this.object.add(this.frameShape);

        //create frame (for scroll behaviour) 
        let frame = scope.add.rectangle(
            bgList.x,
            bgList.y,
            bgList.width,
            bgList.height,
            0xffffff,
            0.0001
            )
            .setOrigin(0)
            .setVisible(true);
        this.object.add(frame);

        //create frame container (the one with mask)
        this.frameContainer = scope.add.container(bgList.x, bgList.y);
        this.object.add(this.frameContainer);

        //create the mask and apply it to frameContainer
        this.mask = this.frameShape.createGeometryMask();
        this.frameContainer.setMask(this.mask);

        //create the content container (the one that holds the logs)
        this.content = scope.add.container(0, 0);
        this.frameContainer.add(this.content);


        //create the scroll behaviour
        frame.setData('classRef', this);
        frame.on('wheel', function(pointer, dx, dy, dz, event) {
            //get classRef
            let classRef = this.getData('classRef');
            //get target
            let target = classRef.content;

            //scroll effect
            target.setPosition(target.x, target.y - dy / 1000 * classRef.frameShape.height);
            //limiter for scroll effect
            if (dy > 0) {
                //limit 'scroll downward'
                if (target.y < classRef.frameShape.height - 29) {
                    //push scroll to limit
                    if (classRef.overflow) target.setPosition(target.x, classRef.frameShape.height - 29);
                    
                    if (!classRef.overflow) target.setPosition(target.x, Math.abs(classRef.cursor.y) - 29);
                }
            }
            else {
                //limit 'scroll upward'
                if (Math.abs(target.y) > Math.abs(classRef.cursor.y)) {
                    //push scroll to limit
                    target.setPosition(target.x, Math.abs(classRef.cursor.y) - 29);
                }
            }
        });
        frame.setInteractive();


        //create the cursor
        this.cursor = {
            x: 0,
            y: 0
        };

/*
        //testing the mask
        let rectangle = scope.add.rectangle(0, 0, 3000, 100, 0xff0000, 0.8);
        this.frameContainer.add(rectangle);
//*/

        //return class ref
        return this.classRef;
    }


    //function for pushing log
    PushLog = function (timestamp = "dd/mm/yyyy hh:mm:ss", device = "device1", state = "open") {
        let scope = this.scene;
        //create the text object
        let log = scope.add.text(
            this.cursor.x,
            this.cursor.y,
            ">[" + timestamp + "] (device: " + device + "): " + state
            )
            .setFontSize(18)
            .setFontFamily('arial')
            .setFill('#000000')
            .setStroke('#000000', 0)
            .setResolution(2)
            .setAlign('left')
            .setOrigin(0)
            .setPadding(3)
            .setFixedSize(this.frameShape.width, 0);
        this.content.add(log);

        //move to see the new log
        this.content.setPosition(0, Math.abs(this.cursor.y));

        //check overflow
        if (Math.abs(this.cursor.y) > this.frameShape.height) {
            //update
            this.overflow = true;
        }

        //update cursor (move it upward)
        this.cursor.y = this.cursor.y - this.newLineGap - log.height;

        return log;
    };


    //function to set position
    setPosition = function (x = this.x, y = this.y) {
        //update root's positioning
        this.root.setPosition(x, y);
    }

    //function to set and update the object origin
    setOrigin = function (x = this.originX, y = this.originY) {
        //set the new origin
        this.originX = x;
        this.originY = y;
        //update the origin
        this.UpdateOrigin();
    }

    //function to update the origin
    UpdateOrigin = function () {
        //update this.object's position relative to root to make it seemed like the origin is changed
        this.object.setPosition(- this.width * this.originX, - this.height * this.originY);
    }

}