export default class DeviceManager{
    constructor(scene, auth, database, dbref){
        this.scene = scene;
        this.auth = auth;
        this.database = database;
        this.dbref = dbref;
        this.devices = [];
    }
}