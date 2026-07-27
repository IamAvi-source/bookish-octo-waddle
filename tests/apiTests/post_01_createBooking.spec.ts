
/* Request Body:Static
This is post API
Author:Avinash
*/
import{test, expect} from '@playwright/test'

test("post api verification",async({request})=>{

    const requestBody={

        firstname: "Jim",
        lastname: "Brown",
        totalprice: 1000,
        depositpaid: true,
        bookingdates: {
            checkin: "2025-07-01",
            checkout: "2025-07-05",
        },
        additionalneeds: "super bowls",
    }

    //send post request 
  const response = await request.post('/booking',{data:requestBody})
  const responseBody=await response.json();
  console.log(responseBody);

  //validate status
  expect(response.ok()).toBeTruthy();
  expect(response.status()).toBe(200);

  //validate reponse body

  expect(responseBody).toHaveProperty("bookingid");
  expect(responseBody).toHaveProperty("booking");
  expect(responseBody).toHaveProperty("booking.additionalneeds");

  //validate individual response object

  const booking=responseBody.booking;
  expect(booking).toMatchObject({
    firstname: "Jim",
        lastname: "Brown",
        totalprice: 1000,
        depositpaid: true,
        additionalneeds: "super bowls",
  })

  //validate booking dates
  expect(booking.bookingdates).toMatchObject({
            checkin: "2025-07-01",
            checkout: "2025-07-05",
  });

})