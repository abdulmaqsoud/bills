let links =document.querySelectorAll(".link");
const windoPathName=window.location.pathname;
console.log(windoPathName);

links.forEach(item => {
    if(item.href.includes(windoPathName)){
        item.classList.add("active");
        console.log("done")
    }else{
        item.classList.remove("active");
    }

    
});