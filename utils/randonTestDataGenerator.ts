import { faker } from "@faker-js/faker";


export class RandomTestDataGenerator
{
    static getFirstname()
    {
        return faker.person.firstName()
    }
    static getLastName()
    {
        return faker.person.lastName();
    }
    static getphoneNumber()
    {
        return faker.phone.number();
    }
    static getEMailId()
    {
       return faker.internet.email();
    }
    static getAddress()
    {
        faker.location.streetAddress();
    }
    static getPassword():string
    {
       return faker.internet.password()
    }
    
}