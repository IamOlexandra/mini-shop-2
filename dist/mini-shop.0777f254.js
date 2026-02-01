let t=[{id:1,title:"Навушники",price:1200,category:"tech"},{id:2,title:"Футболка",price:700,category:"clothes"},{id:3,title:"Смарт-годинник",price:2500,category:"tech"}],e=document.querySelector(".product-container"),r=[];e.innerHTML="",t.forEach(t=>{e.innerHTML+=`
            <div class="product">
                <h3>${t.title}</h3>
                <p>${t.price}</p>
                <button data-id="${t.id}">B</button>
            </div>
        `}),document.querySelector(".product-container").addEventListener("click",e=>{if("BUTTON"!==e.target.tagName)return;let c=Number(e.target.dataset.id);console.log(e.target),r.push(t.find(t=>t.id===c)),console.log(r)});
//# sourceMappingURL=mini-shop.0777f254.js.map
