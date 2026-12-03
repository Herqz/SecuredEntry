import { backend } from '../tools/BackendServerApi.js';
export class Login extends Phaser.Scene {
    constructor() {
        super('Login');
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

        // INIT INPUT
        this.buttonInteractionInit();
        this.keyboardInit();


        // GAMEOBJECTS
        let login_modals = this.loginPanel();
        let sign_up_modals = this.signUpPanel();

        // SIGNAL OF START (event flag as signal to define current state)
        this.events.emit('login_active')
    }


    //---------------------------------GAME OBJECTS MAKER---------------------------------

    //create login panel
    loginPanel(){
        //panel
        let panel = this.add.rectangle(0, 120 * this.SCALE.y, 460, 600, 0xcccccc, 1)
            .setScale(this.SCALE.y)
            .setStrokeStyle(4, 0x000000, 1)
            .setRounded(80);

        //form
        let username_label = this.add.text(0, -110 * this.SCALE.y, 'Username:', this.TEXTSTYLE.label)
            .setOrigin(0.5)
            .setScale(this.SCALE.y);
        let username_input = this.add.rectangle(0, -45 * this.SCALE.y, 360, 70, 0xffffff)
            .setScale(this.SCALE.y)
            .setStrokeStyle(4, 0x000000)
            .setRounded(20);
        let username_text = this.add.text(username_input.x, username_input.y, '', this.TEXTSTYLE.input)
            .setOrigin(0.5)
            .setScale(this.SCALE.y);
        let password_label = this.add.text(0, 50 * this.SCALE.y, 'Password:', this.TEXTSTYLE.label)
            .setOrigin(0.5)
            .setScale(this.SCALE.y);
        let password_input = this.add.rectangle(0, 115 * this.SCALE.y, 360, 70, 0xffffff)
            .setScale(this.SCALE.y)
            .setStrokeStyle(4, 0x000000)
            .setRounded(20);
        let password_text = this.add.text(password_input.x, password_input.y, '', this.TEXTSTYLE.input)
            .setOrigin(0.5)
            .setScale(this.SCALE.y);
        
        //button
        let sign_up_btn = this.add.rectangle(-95 * this.SCALE.y, 325 * this.SCALE.y, 170, 70, 0x000000)
            .setScale(this.SCALE.y)
            .setRounded(20)
            .setData('click_callback', ()=>{
                this.events.emit('sign_up_active');
            })
            .setData('hover_callback', ()=>{
                //what to do when hovered, might have to move since need to affect label
            });
        let sign_up_label = this.add.text(sign_up_btn.x, sign_up_btn.y, 'Sign Up', this.TEXTSTYLE.button)
            .setOrigin(0.5)
            .setScale(this.SCALE.y);
        let login_btn = this.add.rectangle(95 * this.SCALE.y, 325 * this.SCALE.y, 170, 70, 0x000000)
            .setScale(this.SCALE.y)
            .setRounded(20)
            .setData('click_callback', ()=>{
                this.events.emit('submit_login');
            })
            .setData('hover_callback', ()=>{
                //what to do when hovered, might have to move since need to affect label
            });
        let login_label = this.add.text(login_btn.x, login_btn.y, 'Login', this.TEXTSTYLE.button)
            .setOrigin(0.5)
            .setScale(this.SCALE.y);


        //unifying, group them to become 1 obj for easy return without lossing position information
        let container = this.add.container(this.HORIZON.center, this.VERTICAL.center, [
            panel, 
            username_label, username_input, username_text, 
            password_label, password_input, password_text, 
            sign_up_btn, sign_up_label, 
            login_btn, login_label
        ]);
        
    
        //react to event flag as a state
        this.events.on('login_active', ()=>{
            //enable input
            username_input.setInteractive();
            username_text.setInteractive();
            password_input.setInteractive();
            password_text.setInteractive();
            sign_up_btn.setInteractive();
            sign_up_label.setInteractive();
            login_btn.setInteractive();
            login_label.setInteractive();

            container.setVisible(true);

            //fade in (in later development)
        });

        this.events.on('sign_up_active', ()=>{
            //disable input
            username_input.disableInteractive();
            username_text.disableInteractive();
            password_input.disableInteractive();
            password_text.disableInteractive();
            sign_up_btn.disableInteractive();
            sign_up_label.disableInteractive();
            login_btn.disableInteractive();
            login_label.disableInteractive();

            container.setVisible(false);

            //fade out (in later development)
        });

        try{

        }
        catch(error){
            
        }
        this.events.on('submit_login', async ()=>{
            console.log('logging in...');
            try{
                //attempt sign in via backend
                await backend.Login(
                    username_text.text.trim() + '@secure.entry.com',
                    password_text.text
                )
                .then(
                    //run callback
                    (response)=>{
                        //check if response is valid
                        if (response.message !== undefined) {
                            return console.error('error: ', response);
                        }
                        //otherwise log in successfuly
                        console.log('successfully logged in!');
                        this.scene.start('LandingPage')
                    }
                )
                .catch((error) => {
                    console.log(error.message);
                });
            }
            catch(error){
                console.log('Error ' + error.code);
                console.log(error.message);
            }
        });


        //assigning how they react to a click
        this.focusable(username_input, username_text);
        this.focusable(password_input, password_text);//will add login button behaviour
        
        this.buttonInteraction([sign_up_btn, sign_up_label]);
        this.buttonInteraction([login_btn, login_label]);

        return container;
    }

    //create panel
    signUpPanel(){
        let panel = this.add.rectangle(0, 120 * this.SCALE.y, 460, 600, 0xcccccc, 1)
            .setScale(this.SCALE.y)
            .setStrokeStyle(4, 0x000000, 1)
            .setRounded(80);

        //form
        let username_label = this.add.text(0, -110 * this.SCALE.y, 'Username:', this.TEXTSTYLE.label)
            .setOrigin(0.5)
            .setScale(this.SCALE.y);
        let username_input = this.add.rectangle(0, -45 * this.SCALE.y, 360, 70, 0xffffff)
            .setScale(this.SCALE.y)
            .setStrokeStyle(4, 0x000000)
            .setRounded(20);
        let username_text = this.add.text(username_input.x, username_input.y, '', this.TEXTSTYLE.input)
            .setOrigin(0.5)
            .setScale(this.SCALE.y);
        let password_label = this.add.text(0, 50 * this.SCALE.y, 'Password:', this.TEXTSTYLE.label)
            .setOrigin(0.5)
            .setScale(this.SCALE.y);
        let password_input = this.add.rectangle(0, 115 * this.SCALE.y, 360, 70, 0xffffff)
            .setScale(this.SCALE.y)
            .setStrokeStyle(4, 0x000000)
            .setRounded(20);
        let password_text = this.add.text(password_input.x, password_input.y, '', this.TEXTSTYLE.input)
            .setOrigin(0.5)
            .setScale(this.SCALE.y);
        
        //button
        let back_btn = this.add.rectangle(-95 * this.SCALE.y, 325 * this.SCALE.y, 170, 70, 0x000000)
            .setScale(this.SCALE.y)
            .setRounded(20)
            .setData('click_callback', ()=>{
                this.events.emit('login_active');
            })
            .setData('hover_callback', ()=>{
                //what to do when hovered, might have to move since need to affect label
            });;
        let back_label = this.add.text(back_btn.x, back_btn.y, 'Back', this.TEXTSTYLE.button)
            .setOrigin(0.5)
            .setScale(this.SCALE.y);
        let sign_up_btn = this.add.rectangle(95 * this.SCALE.y, 325 * this.SCALE.y, 170, 70, 0x000000)
            .setScale(this.SCALE.y)
            .setRounded(20)
            .setData('click_callback', ()=>{
                this.events.emit('submit_sign_up');
            })
            .setData('hover_callback', ()=>{
                //what to do when hovered, might have to move since need to affect label
            });;
        let sign_up_label = this.add.text(sign_up_btn.x, sign_up_btn.y, 'Sign Up', this.TEXTSTYLE.button)
            .setOrigin(0.5)
            .setScale(this.SCALE.y);


        //unifying, group them to become 1 obj.
        let container = this.add.container(this.HORIZON.center, this.VERTICAL.center, [
            panel, 
            username_label, username_input, username_text, 
            password_label, password_input, password_text, 
            back_btn, back_label,
            sign_up_btn, sign_up_label
        ]);


        //react to event flag as a state
        this.events.on('sign_up_active', ()=>{
            //enable input
            username_input.setInteractive();
            username_text.setInteractive();
            password_input.setInteractive();
            password_text.setInteractive();
            back_btn.setInteractive();
            back_label.setInteractive();
            sign_up_btn.setInteractive();
            sign_up_label.setInteractive();

            container.setVisible(true);

            //fade in (in later development)
        });

        this.events.on('login_active', ()=>{
            //disable input
            username_input.disableInteractive();
            username_text.disableInteractive();
            password_input.disableInteractive();
            password_text.disableInteractive();
            back_btn.disableInteractive();
            back_label.disableInteractive();
            sign_up_btn.disableInteractive();
            sign_up_label.disableInteractive();

            container.setVisible(false);

            //fade out (in later development)
        });

        this.events.on('submit_sign_up', ()=>{
            console.log('creating account...');
            try{
                //register via backend
                backend.Register(
                    username_text.text.trim() + '@secure.entry.com',
                    password_text.text
                )
                .then(
                    //run callback
                    (response)=>{
                        //get error
                        if (response.message !== undefined) {
                            return console.log('Error: ', response.message);
                        }
                        console.log('successfully created an account and logged in!');
                        this.scene.start('LandingPage')
                    }
                )
                .catch((error)=>{
                    console.log(error.message);
                });
            }
            catch(error){
                console.log('Error ' + error.code);
                console.log(error.message);
            }
        });
        



        //assigning click behaviour for input
        this.focusable(username_input, username_text);
        this.focusable(password_input, password_text);//will add sign up button behaviour

        this.buttonInteraction([back_btn, back_label]);
        this.buttonInteraction([sign_up_btn, sign_up_label]);


        return container;
    }


    //---------------------------INPUTS---------------------------

    //click Listener, let the clickable gameobject react
    buttonInteractionInit(){
        this.input.on('pointerup', (pointer, obj)=>{
            this.events.emit('clicked', obj);
        });
        this.input.on('pointerover', (pointer, obj)=>{
            this.events.emit('hovered', obj);
        });
    }

    //textfocus, assign behaviour when a click occurred, require typeable(txt) function
    focusable(obj, txt){
        //assign listener to affect the content of txt
        this.typeable(txt);

        //create on click callback/behaviour
        obj.setData('clicked', ()=>{
            //highlight obj
            txt.setData('focused', true);
        });
        obj.setData('unfocus', ()=>{
            //unhightlight obj
            txt.setData('focused', false); 
        });

        //when a pointer click anywhere, if pointer is above obj or txt then focus, else unfocus
        this.events.on('clicked', (clicked_obj)=>{
            if(clicked_obj.includes(obj) || clicked_obj.includes(txt)){
                obj.getData('clicked')();
            }
            else{
                obj.getData('unfocus')();
            }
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

    //keyboard listener
    keyboardInit(){
        this.registry.set('capital', false);
        this.registry.set('shift', false);

        this.input.keyboard.on('keyup-CAPS-LOCK', ()=>{
            this.registry.set('capital', !(this.registry.get('capital')));
        });
        this.input.keyboard.on('keydown-SHIFT', ()=>{
            this.registry.set('shift', true);
        });
        this.input.keyboard.on('keyup-SHIFT', ()=>{
            this.registry.set('shift', false);
        });
    }

    //make text typeable if txt.getData('focused') == true
    typeable(txt){
        txt.setData('focused', false);
        
        this.input.keyboard.on('keydown-BACKSPACE', ()=>{
            if(txt.text.length > 0 && txt.getData('focused')){
                txt.setText(txt.text.slice(0, -1));
            }
        });

        //numeric and symbol
        this.input.keyboard.on('keydown-SPACE', ()=>{
            if(txt.text.length < 20 && txt.getData('focused')){
                txt.setText(txt.text + ' ');
            }
        });
        this.input.keyboard.on('keydown-ONE', ()=>{
            if(txt.text.length < 20 && txt.getData('focused')){
                if(this.registry.get('shift')){
                    txt.setText(txt.text + '!');
                }
                else{
                    txt.setText(txt.text + '1');
                }
            }
        });
        this.input.keyboard.on('keydown-TWO', ()=>{
            if(txt.text.length < 20 && txt.getData('focused')){
                if(this.registry.get('shift')){
                    txt.setText(txt.text + '@');
                }
                else{
                    txt.setText(txt.text + '2');
                }
            }
        });
        this.input.keyboard.on('keydown-THREE', ()=>{
            if(txt.text.length < 20 && txt.getData('focused')){
                if(this.registry.get('shift')){
                    txt.setText(txt.text + '#');
                }
                else{
                    txt.setText(txt.text + '3');
                }
            }
        });
        this.input.keyboard.on('keydown-FOUR', ()=>{
            if(txt.text.length < 20 && txt.getData('focused')){
                if(this.registry.get('shift')){
                    txt.setText(txt.text + '$');
                }
                else{
                    txt.setText(txt.text + '4');
                }
            }
        });
        this.input.keyboard.on('keydown-FIVE', ()=>{
            if(txt.text.length < 20 && txt.getData('focused')){
                if(this.registry.get('shift')){
                    txt.setText(txt.text + '%');
                }
                else{
                    txt.setText(txt.text + '5');
                }
            }
        });
        this.input.keyboard.on('keydown-SIX', ()=>{
            if(txt.text.length < 20 && txt.getData('focused')){
                if(this.registry.get('shift')){
                    txt.setText(txt.text + '^');
                }
                else{
                    txt.setText(txt.text + '6');
                }
            }
        });
        this.input.keyboard.on('keydown-SEVEN', ()=>{
            if(txt.text.length < 20 && txt.getData('focused')){
                if(this.registry.get('shift')){
                    txt.setText(txt.text + '&');
                }
                else{
                    txt.setText(txt.text + '7');
                }
            }
        });
        this.input.keyboard.on('keydown-EIGHT', ()=>{
            if(txt.text.length < 20 && txt.getData('focused')){
                if(this.registry.get('shift')){
                    txt.setText(txt.text + '*');
                }
                else{
                    txt.setText(txt.text + '8');
                }
            }
        });
        this.input.keyboard.on('keydown-NINE', ()=>{
            if(txt.text.length < 20 && txt.getData('focused')){
                if(this.registry.get('shift')){
                    txt.setText(txt.text + '(');
                }
                else{
                    txt.setText(txt.text + '9');
                }
            }
        });
        this.input.keyboard.on('keydown-ZERO', ()=>{
            if(txt.text.length < 20 && txt.getData('focused')){
                if(this.registry.get('shift')){
                    txt.setText(txt.text + ')');
                }
                else{
                    txt.setText(txt.text + '0');
                }
            }
        });
        this.input.keyboard.on('keydown-MINUS', ()=>{
            if(txt.text.length < 20 && txt.getData('focused')){
                if(this.registry.get('shift')){
                    txt.setText(txt.text + '_');
                }
                else{
                    txt.setText(txt.text + '-');
                }
            }
        });
        this.input.keyboard.on('keydown-PLUS', ()=>{
            if(txt.text.length < 20 && txt.getData('focused')){
                if(this.registry.get('shift')){
                    txt.setText(txt.text + '+');
                }
                else{
                    txt.setText(txt.text + '=');
                }
            }
        });

        //alphabet
        this.input.keyboard.on('keydown-A', ()=>{
            if(txt.text.length < 20 && txt.getData('focused')){
                if(this.registry.get('capital') !== this.registry.get('shift')){
                    txt.setText(txt.text + 'A');
                }
                else{
                    txt.setText(txt.text + 'a');
                }
            }
        });
        this.input.keyboard.on('keydown-B', ()=>{
            if(txt.text.length < 20 && txt.getData('focused')){
                if(this.registry.get('capital') !== this.registry.get('shift')){
                    txt.setText(txt.text + 'B');
                }
                else{
                    txt.setText(txt.text + 'b');
                }
            }
        });
        this.input.keyboard.on('keydown-C', ()=>{
            if(txt.text.length < 20 && txt.getData('focused')){
                if(this.registry.get('capital') !== this.registry.get('shift')){
                    txt.setText(txt.text + 'C');
                }
                else{
                    txt.setText(txt.text + 'c');
                }
            }
        });
        this.input.keyboard.on('keydown-D', ()=>{
            if(txt.text.length < 20 && txt.getData('focused')){
                if(this.registry.get('capital') !== this.registry.get('shift')){
                    txt.setText(txt.text + 'D');
                }
                else{
                    txt.setText(txt.text + 'd');
                }
            }
        });
        this.input.keyboard.on('keydown-E', ()=>{
            if(txt.text.length < 20 && txt.getData('focused')){
                if(this.registry.get('capital') !== this.registry.get('shift')){
                    txt.setText(txt.text + 'E');
                }
                else{
                    txt.setText(txt.text + 'e');
                }
            }
        });
        this.input.keyboard.on('keydown-F', ()=>{
            if(txt.text.length < 20 && txt.getData('focused')){
                if(this.registry.get('capital') !== this.registry.get('shift')){
                    txt.setText(txt.text + 'F');
                }
                else{
                    txt.setText(txt.text + 'f');
                }
            }
        });
        this.input.keyboard.on('keydown-G', ()=>{
            if(txt.text.length < 20 && txt.getData('focused')){
                if(this.registry.get('capital') !== this.registry.get('shift')){
                    txt.setText(txt.text + 'G');
                }
                else{
                    txt.setText(txt.text + 'g');
                }
            }
        });
        this.input.keyboard.on('keydown-H', ()=>{
            if(txt.text.length < 20 && txt.getData('focused')){
                if(this.registry.get('capital') !== this.registry.get('shift')){
                    txt.setText(txt.text + 'H');
                }
                else{
                    txt.setText(txt.text + 'h');
                }
            }
        });
        this.input.keyboard.on('keydown-I', ()=>{
            if(txt.text.length < 20 && txt.getData('focused')){
                if(this.registry.get('capital') !== this.registry.get('shift')){
                    txt.setText(txt.text + 'I');
                }
                else{
                    txt.setText(txt.text + 'i');
                }
            }
        });
        this.input.keyboard.on('keydown-J', ()=>{
            if(txt.text.length < 20 && txt.getData('focused')){
                if(this.registry.get('capital') !== this.registry.get('shift')){
                    txt.setText(txt.text + 'J');
                }
                else{
                    txt.setText(txt.text + 'j');
                }
            }
        });
        this.input.keyboard.on('keydown-K', ()=>{
            if(txt.text.length < 20 && txt.getData('focused')){
                if(this.registry.get('capital') !== this.registry.get('shift')){
                    txt.setText(txt.text + 'K');
                }
                else{
                    txt.setText(txt.text + 'k');
                }
            }
        });
        this.input.keyboard.on('keydown-L', ()=>{
            if(txt.text.length < 20 && txt.getData('focused')){
                if(this.registry.get('capital') !== this.registry.get('shift')){
                    txt.setText(txt.text + 'L');
                }
                else{
                    txt.setText(txt.text + 'l');
                }
            }
        });
        this.input.keyboard.on('keydown-M', ()=>{
            if(txt.text.length < 20 && txt.getData('focused')){
                if(this.registry.get('capital') !== this.registry.get('shift')){
                    txt.setText(txt.text + 'M');
                }
                else{
                    txt.setText(txt.text + 'm');
                }
            }
        });
        this.input.keyboard.on('keydown-N', ()=>{
            if(txt.text.length < 20 && txt.getData('focused')){
                if(this.registry.get('capital') !== this.registry.get('shift')){
                    txt.setText(txt.text + 'N');
                }
                else{
                    txt.setText(txt.text + 'n');
                }
            }
        });
        this.input.keyboard.on('keydown-O', ()=>{
            if(txt.text.length < 20 && txt.getData('focused')){
                if(this.registry.get('capital') !== this.registry.get('shift')){
                    txt.setText(txt.text + 'O');
                }
                else{
                    txt.setText(txt.text + 'o');
                }
            }
        });
        this.input.keyboard.on('keydown-P', ()=>{
            if(txt.text.length < 20 && txt.getData('focused')){
                if(this.registry.get('capital') !== this.registry.get('shift')){
                    txt.setText(txt.text + 'P');
                }
                else{
                    txt.setText(txt.text + 'p');
                }
            }
        });
        this.input.keyboard.on('keydown-Q', ()=>{
            if(txt.text.length < 20 && txt.getData('focused')){
                if(this.registry.get('capital') !== this.registry.get('shift')){
                    txt.setText(txt.text + 'Q');
                }
                else{
                    txt.setText(txt.text + 'q');
                }
            }
        });
        this.input.keyboard.on('keydown-R', ()=>{
            if(txt.text.length < 20 && txt.getData('focused')){
                if(this.registry.get('capital') !== this.registry.get('shift')){
                    txt.setText(txt.text + 'R');
                }
                else{
                    txt.setText(txt.text + 'r');
                }
            }
        });
        this.input.keyboard.on('keydown-S', ()=>{
            if(txt.text.length < 20 && txt.getData('focused')){
                if(this.registry.get('capital') !== this.registry.get('shift')){
                    txt.setText(txt.text + 'S');
                }
                else{
                    txt.setText(txt.text + 's');
                }
            }
        });
        this.input.keyboard.on('keydown-T', ()=>{
            if(txt.text.length < 20 && txt.getData('focused')){
                if(this.registry.get('capital') !== this.registry.get('shift')){
                    txt.setText(txt.text + 'T');
                }
                else{
                    txt.setText(txt.text + 't');
                }
            }
        });
        this.input.keyboard.on('keydown-U', ()=>{
            if(txt.text.length < 20 && txt.getData('focused')){
                if(this.registry.get('capital') !== this.registry.get('shift')){
                    txt.setText(txt.text + 'U');
                }
                else{
                    txt.setText(txt.text + 'u');
                }
            }
        });
        this.input.keyboard.on('keydown-V', ()=>{
            if(txt.text.length < 20 && txt.getData('focused')){
                if(this.registry.get('capital') !== this.registry.get('shift')){
                    txt.setText(txt.text + 'V');
                }
                else{
                    txt.setText(txt.text + 'v');
                }
            }
        });
        this.input.keyboard.on('keydown-W', ()=>{
            if(txt.text.length < 20 && txt.getData('focused')){
                if(this.registry.get('capital') !== this.registry.get('shift')){
                    txt.setText(txt.text + 'W');
                }
                else{
                    txt.setText(txt.text + 'w');
                }
            }
        });
        this.input.keyboard.on('keydown-X', ()=>{
            if(txt.text.length < 20 && txt.getData('focused')){
                if(this.registry.get('capital') !== this.registry.get('shift')){
                    txt.setText(txt.text + 'X');
                }
                else{
                    txt.setText(txt.text + 'x');
                }
            }
        });
        this.input.keyboard.on('keydown-Y', ()=>{
            if(txt.text.length < 20 && txt.getData('focused')){
                if(this.registry.get('capital') !== this.registry.get('shift')){
                    txt.setText(txt.text + 'Y');
                }
                else{
                    txt.setText(txt.text + 'y');
                }
            }
        });
        this.input.keyboard.on('keydown-Z', ()=>{
            if(txt.text.length < 20 && txt.getData('focused')){
                if(this.registry.get('capital') !== this.registry.get('shift')){
                    txt.setText(txt.text + 'Z');
                }
                else{
                    txt.setText(txt.text + 'z');
                }
            }
        });
    }

}
