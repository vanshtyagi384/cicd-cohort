const request = require("supertest")
const app = require("./index")



describe("Express App", () => {
   it("GET / return hello world", async()=> {

    const res = await request(app).get("/");
      expect(res.statusCode).toBe(200)
      expect(res.text).toBe("hello wolrd");

    });


     it("GET / :id return Hello World with id ", async()=> {

    const res = await request(app).get("/chai");
      expect(res.statusCode).toBe(200)
      expect(res.text).toBe("hello wolrd chai");

    });
});