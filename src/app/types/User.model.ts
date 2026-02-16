export default class User {
  id: number;
  username: string;
  userId: string;
  email?:string[];
  phoneNumber?: number[];
  allowedServers:number[];
  picture:string = '';

  constructor(name:string, email:string, phoneNumber:number, id: number, userId:string, allowedServers:number[]) {
    this.username = name;
    if(email){
      this.email = [email];
    } else{
      this.email = [];
    }
    if(phoneNumber){
      this.phoneNumber = [phoneNumber];
    } else {
      this.phoneNumber = []
    }
    this.id = id;
    this.userId = userId;
    this.allowedServers = allowedServers;
  }

  insertEmail(email:string){
    if(this.email){
      this.email.push(email);
    } else {
      this.email = [email];
    }
  }

  insertPhoneNumber(phoneNumber:number){
    if(this.phoneNumber){
      this.phoneNumber.push(phoneNumber);
    } else {
      this.phoneNumber = [phoneNumber];
    }
  }

}
