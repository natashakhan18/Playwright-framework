exports.HomePage = class HomePage {

    constructor(page){
        this.page = page;
        this.ProductList = "//*[@id='tbodyid']/div[2]/div/div/h4/a";
        this.addToCartbtn = "//a[normalize-space()='Add to cart']";
        this.cart= "//a[normalize-space()='Cart']";
        
        //this.PlaceOrder="//button[normalize-space()='Place Order']";
        //this.POName="#name"
        //this.POCountry="#country"
        //this.POCity="#city"
        //this.POCC="//label[normalize-space()='Credit card:'']"
        //this.POMnth="#month"
        //this.POYear="#year"
        //this.Purchase="//button[normalize-space()='Purchase']"
    }

        // this method take product as parameter 
        async addProductToCart(productName){
            // it will capture all the products in listvariable
            //$$ it will get all elements in the form of array
            const ProductList = await this.page.$$(this.ProductList);
            //it will search all the products with loop for searh product  
            for (const product of productList) {
                // if product content is same then it will click on it 
                if(productName === await product.textContent()){
                      await product.click()
                      break;
                  }

                  await this.page.on('dialog', async dialog =>{
                    if(diaglog.message().includes('added')){
                    await dialog.accept();  
                    }
                  })
        
             await this.page.locator(this.addToCartbtn).click(); 
        }

         async gotoCart(){
            await this.page.locator(this.cart).click();

        }
                  
    }

}