const {test,expect} = require('@playwright/test');

test.describe('Api: register', ()=> {
    test('create an account',async({request})=>{
        const email =`api${Date.now}@example.com`
        const res = await request.post('/api/register',{
            data:{name:'Api user',email, password:'Password123'},
        })
        expect(res.status()).toBe(201)
        const body =await res.json()
        console.log(body)
        expect(body.user.email).toBe(email)
    })
    test('reject duplicate email',async({request})=>{
        const data ={
            name:'Dup1',
            email:`dup${Date.now}@example.com`,
            password:'Dup1234'
        }
        const first = await request.post('/api/register',{data})
        expect(first.status()).toBe(201)

        const second = await request.post('/api/register',{data})
        console.log(second.status(),await second.json())
        expect(second.status()).toBe(400)
    })
    test('reject absent email', async({request})=>{
        const data1 = {
            name:'newUser',
            email:'',
            password:"newUser123"
        }
        const third = await request.post('/api/register',{data1})
        console.log(third.status(),await third.json())
        expect(third.status()).toBe(400)  
    })
})