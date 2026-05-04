const searchBar = document.getElementById("search");
const list = document.querySelectorAll("ul li");
console.log(list)
searchBar.addEventListener('input',(e)=>{
    const search = e.target.value.toLocaleLowerCase();
    list.forEach(item => {
        const items = item.textContent.toLowerCase();
        if(items.includes(search)){
            item.style.display = '';
        }else{
            item.style.display = 'none';
        }
        
    });

});