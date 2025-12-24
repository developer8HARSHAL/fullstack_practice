const { add, sub, obj, ide, debt, reset} = require('./fun')


describe("add function", () => {

    test("add fun", () => {
        expect(add(1, 2)).toBe(3)
    });

    test("add the nu", () => {
        expect(add(2, 5)).toBe(7)

    });
})

describe("subtract function", () => {
    test("subtract fun", () => {
        expect(sub(5, 2)).toBe(3)
    })
    test("subtract fun", () => {
        expect(sub(1, 2)).toBe(-1)
    })
})

describe("Test object", () => {
    test("object", () => {
        expect(obj()).toEqual([1, 2, 3])
    })
})

describe("details",()=>{
    test("data",()=>{
        expect(ide()).toEqual({
            id:1,
            name:"harshal"
        })
    })
})



describe("debt function",()=>{

    beforeEach(()=>{
       reset()
    })
     test("first",()=>{
        expect(debt(5)).toBe(5)
    })
    test("second",()=>{
        expect(debt(15)).toBe(15)
    })
})

   