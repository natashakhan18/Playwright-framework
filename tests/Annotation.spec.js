import {test, expect} from '@playwright/test'

//only
test.only('test1', async({page}) =>{
    console.log('this is test1')

})

//skip
test.skip('test2', async({page}) =>{
    console.log('this is test1')

})



//skip base on condition
test.skip('test3', async({page}) =>{
    console.log('this is test2')
    if(browserName=== 'chromium'){
        test.skip()
    }
})


//Fixme
test('test4', async({page})=>{
    test.fixme()
    console.log('this is test 4')
})

//Fail
test('test5', async({page})=>{
    test.fail() // exp
    console.log('this is Faill test')
    expect(1).toBe(1); //actual
})