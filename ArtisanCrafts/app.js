const products = [
{name:"Handmade Ceramic Vase",price:45,category:"Ceramics",
image:"https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=600"},
{name:"Artisan Gold Earrings",price:35,category:"Jewelry",
image:"https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600"},
{name:"Handcrafted Pottery",price:55,category:"Ceramics",
image:"https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?w=600"},
{name:"Decorative Home Bowl",price:40,category:"Home Decor",
image:"https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=600"},
{name:"Handmade Necklace",price:29,category:"Jewelry",
image:"https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600"},
{name:"Artisan Home Decor",price:60,category:"Home Decor",
image:"https://images.unsplash.com/photo-1603006905003-be475563bc59?w=600"}
];

let cart=[];
let category="All";

function render(){
 const query=document.getElementById("search").value.toLowerCase();
 const shown=products.filter(p=>
 (category==="All"||p.category===category)&&
 p.name.toLowerCase().includes(query));
 document.getElementById("productsGrid").innerHTML=shown.map(p=>`
 <article class="card">
 <img src="${p.image}" alt="${p.name}">
 <h3>${p.name}</h3>
 <p>${p.category} · $${p.price}</p>
 <button onclick="add('${p.name}')">Add to Cart</button>
 </article>`).join("");
}
function add(name){
 const p=products.find(x=>x.name===name);
 cart.push(p);
 document.getElementById("count").textContent=cart.length;
}
function showCart(){
 document.getElementById("cartItems").innerHTML=cart.map(
 p=>`<p>${p.name} — $${p.price}</p>`).join("")||"Your cart is empty.";
 const total=cart.reduce((s,p)=>s+p.price,0);
 document.getElementById("total").textContent="Total: $"+total;
 document.getElementById("cartDialog").showModal();
}
document.getElementById("search").addEventListener("input",render);
document.querySelectorAll("[data-category]").forEach(b=>
 b.addEventListener("click",()=>{
 category=b.dataset.category;render();
 }));
document.getElementById("cartBtn").onclick=showCart;
document.getElementById("closeCart").onclick=()=>
 document.getElementById("cartDialog").close();
document.getElementById("checkout").onclick=()=>{
 document.getElementById("cartDialog").close();
 document.getElementById("checkoutTotal").textContent=
 "Total: $"+cart.reduce((s,p)=>s+p.price,0);
 document.getElementById("checkoutDialog").showModal();
};
document.getElementById("checkoutForm").onsubmit=e=>{
 e.preventDefault();
 alert("Demo order completed! Thank you for shopping with ArtisanCrafts.");
 cart=[];
 document.getElementById("count").textContent="0";
 document.getElementById("checkoutDialog").close();
 render();
};
render();
