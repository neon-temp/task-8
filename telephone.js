// Telephone class
class Telephone {
  constructor() {
    this.phoneNumbers = new Set();
    this.observers = [];
  }

  // Add a new phone number
  AddPhoneNumber(phoneNumber) {
    if (!phoneNumber || typeof phoneNumber !== "string") {
      console.log("Invalid phone number");
      return;
    }
    this.phoneNumbers.add(phoneNumber);
    console.log(`Added Phone Number: ${phoneNumber}`);
  }

  // Remove a phone number
  RemovePhoneNumber(phoneNumber) {
    if (this.phoneNumbers.delete(phoneNumber)) {
      console.log(`Removed Phone Number: ${phoneNumber}`);
    } else {
      console.log(`Number not found: ${phoneNumber}`);
    }
  }

  // Dial phone number
  DialPhoneNumber(phoneNumber) {
    if (!this.phoneNumbers.has(phoneNumber)) {
      console.log(`Cannot dial. ${phoneNumber} is not in contacts.`);
      return;
    }
    console.log(`Dialing...`);
    // notify all observers
    this.notifyObservers(phoneNumber);
  }
  // Observer pattern methods
  addObserver(observer) {
    if (observer && typeof observer.notify === "function") {
      this.observers.push(observer);
      console.log("Observer added");
    }
  }
  RemoveObserver(observer) {
    const index = this.observers.indexOf(observer);
    if (index > -1) {
      this.observers.splice(index, 1);
      console.log("Observer removed");
    }
  }
  notifyObservers(phoneNumber) {
    this.observers.forEach((observer) => observer.notify(phoneNumber));
  }
}
// Observer interface -using "notify" method
class observer {
  notify(phoneNumber) {
    throw new Error("Observer must implement notify method");
  }
}
// Observer 1
class phoneNumberPrint extends observer {
  notify(phoneNumber) {
    console.log(`Phone Number: ${phoneNumber}`);
  }
}
//  Observer 2
class dialingPrint extends observer {
  notify(phoneNumber) {
    console.log(`Now Dialing.... ${phoneNumber}`);
  }
}
// Create Telephone Object
const Phone = new Telephone();

// Create observers Object
const print1 = new phoneNumberPrint();
const print2 = new dialingPrint();

// Add the observers to Telephone
Phone.addObserver(print1);
Phone.addObserver(print2);

// console

Phone.AddPhoneNumber("2347023232");
Phone.AddPhoneNumber("09045671920");

Phone.DialPhoneNumber("2347023232");

Phone.DialPhoneNumber("10000000000");

Phone.RemovePhoneNumber("09045671920");

// Remove the observers to Telephone
Phone.RemoveObserver(print1);
Phone.RemoveObserver(print2);
