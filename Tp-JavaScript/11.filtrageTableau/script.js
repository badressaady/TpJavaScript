const input =  document.getElementById("input");
const products =document.getElementById("Products");
const productArray = ["Ordinateur portable","smartphone","playstation","smart tv"] ;
productArray.forEach((product)=>{
    products.innerHTML+=product +"</br>";
})
input.addEventListener('keydown',(e)=>{
    const searched= input.value.trim().toLowerCase();
    if(e.key==="Enter"){
        const filtered =  productArray.filter(
            (item)=>item.toLowerCase().includes(searched)
        )
        products.innerHTML="";

        filtered.forEach((item)=>{
            products.innerHTML+=item+"</br>";
        })
    }
})
