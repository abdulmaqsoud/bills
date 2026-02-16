let Customer = document.getElementById("Customer");
let phone = document.getElementById("Phone");
let product = document.getElementById("Product");
let price = document.getElementById("Price");
let createBillBtn = document.getElementById("create");
let billsProdicts = document.getElementById("bills-prodicts");
let addItemBtn = document.getElementsByClassName("add-item")[0];
let clearBtn = document.getElementsByClassName("clear")[0];
let prints =document.getElementById("print");



// كود بيشتغل أول ما الصفحة تفتح





let newItems = document.getElementById("item-prodects");
let BillsProdect;

createBillBtn.addEventListener("click", (eo) => {
  eo.preventDefault();

  let Biils = {
    Customer: Customer.value,
    Number: phone.value,
    product: product.value,
    price: price.value,
  };

    const newDate = new Date();
    let Dates= newDate.toLocaleDateString();

  BillsProdect = `
<div class="invoice-box">
        <div class="head">
          <h2 class="fontstyle">عبقرينو</h2>
          <p>فاتورة رقم: #${Math.round(Math.random()*1000000)}
            <br>
            التاريخ: ${Dates}
          </p>
        </div>
        <div class="clients-info">
          <p>
            اسم المحل: عبقرينو
            <br>
           
            العنوان: محافظه الجيزه المنيب 10شارع عمر مكرم <br> متفرع من شارع الجامع بجوار بن قرطبه
            <br>
            تلفون المحل: 01276663301
          </p>

          <p>
            اسم العميل: ${Biils.Customer}  <span id="customer-name"></span>
            <br>
            موبايل: ${Biils.Number}   <span id="customer-phone"></span>
          </p>

        
        
        </div>
        <div class="info-price">
          <h4>المنتج</h4>
          <h4>السعر</h4>
        </div>
        <div class="products-list">
          <div class="Item">
            <p>${Biils.product}</p>
            <p class="item-price">${Biils.price} ج.م</p>
          </div>

          <hr>
        
        </div>
        <div dir="ltr" class="total-price">
          <h3>الإجمالي: <span id="total-amount">15000 ج.م</span></h3>
        </div>

</div>

    `;

  billsProdicts.innerHTML = BillsProdect;
  billsProdicts.style.display = "block";


  

  addItemBtn.addEventListener("click", (eo) => {


    let Biils = {
      Customer: Customer.value,
      Number: phone.value,
      product: product.value,
      price: price.value,
    };

  eo.preventDefault();

  console.log("hello");

  let newitem = `
        <div class="Item">
            <p>${Biils.product}</p>
            <p class="item-price">${Biils.price} ج.م</p>
          </div>
          <hr>
 
    `;
    billsProdicts.getElementsByClassName("products-list")[0].innerHTML += newitem;
    totAllPrice();
    addNewItem();
    
    
});

let itemprice;

function totAllPrice(){
  let total =0;
  let itempodects= document.querySelectorAll(".Item");
  
  itempodects.forEach((item)=>{
   itemprice= item.getElementsByClassName("item-price")[0].innerText.replace(" ج.م", "");
    console.log(itemprice);
  total += +itemprice


  // let itemprice= billsProdicts.getElementsByClassName("products-list")[0].getElementsByClassName("Item")[0].getElementsByClassName("item-price")[0].innerText.replace(" ج.م", "");

});
let totaleprices=document.getElementById("total-amount");


totaleprices.innerText= `${total} ج.م`


 addNewItem();

console.log(total);

}
totAllPrice();

scroll({
  top:550,
  behavior:"smooth"

})
prints.style.display="block";

prints.addEventListener("click",(eo)=>{
eo.innerText="Printed"
setTimeout(item=>{
  eo.innerText="Print";
},200)




})




});




























clearBtn.addEventListener("click", (eo) => {
    eo.preventDefault();
    newItem();

})



function addNewItem() {
    product.value = "";
    price.value = "";
};



function newItem(){
    Customer.value = "";
    phone.value = "";
    product.value = "";
    price.value = "";

};
console.log("hello")