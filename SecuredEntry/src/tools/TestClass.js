export default class TestClass{
    constructor(text){
        this.text = this.testFunction(text);

        this.init();
    }

    init(){
        console.log(this.text);
    }

    testFunction(txt){
        return txt + ' yeah';
    }
}