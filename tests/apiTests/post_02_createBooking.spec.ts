/* 
Payload will be fetched from json file
*/
import { test, expect } from '@playwright/test';
import { log } from 'console';
import fs from 'fs';

test('post req fetching playload json file', async ({ request }) => {
    const filePath = "testData/requestBody.json"
    const requestBody = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    const response = await request.post('/booking', { data: requestBody });
    const responseBody = await response.json();
    console.log(responseBody)

    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

    //validate body
    //validate response body attributes
    expect(responseBody).toHaveProperty("bookingid")
    expect(responseBody).toHaveProperty("booking")
    expect(responseBody).toHaveProperty("booking.additionalneeds")

    const booking = responseBody.booking;

    expect(booking).toMatchObject({

        firstname: requestBody.firstname,
        lastname: requestBody.lastname,
        totalprice: requestBody.totalprice,
        depositpaid: requestBody.depositpaid,
        additionalneeds: requestBody.additionalneeds

    })

     //validate booking dates (nested json object)
    expect(booking.bookingdates).toMatchObject({
            checkin: requestBody.bookingdates.checkin,
            checkout: requestBody.bookingdates.checkout,
        });


})
