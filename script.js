const menu=[
{id:1,n:"Smoky BBQ Burger",c:"Burgers",p:249,r:4.9,e:"🍔",d:"Double patty, cheddar, smoky BBQ glaze.",pop:98},
{id:2,n:"Pink Pepper Crunch",c:"Burgers",p:289,r:4.9,e:"🍔",d:"Crispy onions, pepper sauce, cheddar.",pop:97},
{id:3,n:"Classic Cheeseburger",c:"Burgers",p:199,r:4.8,e:"🍔",d:"Beef patty, American cheese, house sauce.",pop:94},
{id:4,n:"Firebird Chicken",c:"Chicken",p:269,r:4.8,e:"🍗",d:"Crispy chicken, hot glaze, cool slaw.",pop:93},
{id:5,n:"Crispy Chicken Wrap",c:"Wraps",p:219,r:4.7,e:"🌯",d:"Crispy chicken, lettuce and chipotle mayo.",pop:89},
{id:6,n:"Loaded Pitstop Fries",c:"Sides",p:149,r:4.9,e:"🍟",d:"Crispy fries, cheese sauce and jalapeño.",pop:96},
{id:7,n:"Cajun Fries",c:"Sides",p:99,r:4.7,e:"🍟",d:"Golden fries with smoky Cajun spice.",pop:84},
{id:8,n:"Pink Lemonade",c:"Drinks",p:79,r:4.8,e:"🥤",d:"House lemonade with a berry twist.",pop:91},
{id:9,n:"Cola Zero",c:"Drinks",p:59,r:4.6,e:"🥤",d:"Ice-cold zero sugar cola.",pop:82},
{id:10,n:"Strawberry Shake",c:"Desserts",p:159,r:4.9,e:"🥤",d:"Thick strawberry shake with vanilla cream.",pop:95},
{id:11,n:"Choco Lava Cup",c:"Desserts",p:129,r:4.8,e:"🍫",d:"Warm chocolate center, soft cake shell.",pop:88},
{id:12,n:"Pitstop Combo",c:"Combos",p:399,r:4.9,e:"🍔",d:"Burger, loaded fries and a drink.",pop:99}];
const cats=["All","Burgers","Chicken","Wraps","Sides","Drinks","Desserts","Combos"];
let S={cat:"All",q:"",sort:"popular",cart:JSON.parse(localStorage.getItem("pscart")||"[]"),theme:localStorage.getItem("pstheme")||"dark"}, custom;
const $=x=>document.getElementById(x), money=x=>"₹"+Math.round(x).toLocaleString("en-IN");
function toast(x){$("toast").textContent=x;$("toast").classList.add("show");clearTimeout(window.t);window.t=setTimeout(()=>$("toast").classList.remove("show"),1800)}
function theme(){document.body.classList.toggle("light",S.theme==="light");$("theme").textContent=S.theme==="light"?"☀":"☾";localStorage.setItem("pstheme",S.theme)}
function filters(){$("filters").innerHTML=cats.map(x=>`<button class="filter ${S.cat===x?"active":""}" data-cat="${x}">${x}</button>`).join("")}
function list(){let a=menu.filter(x=>(S.cat==="All"||x.c===S.cat)&&(x.n+" "+x.d+" "+x.c).toLowerCase().includes(S.q.toLowerCase()));if(S.sort==="rating")a.sort((a,b)=>b.r-a.r);if(S.sort==="low")a.sort((a,b)=>a.p-b.p);if(S.sort==="high")a.sort((a,b)=>b.p-a.p);if(S.sort==="popular")a.sort((a,b)=>b.pop-a.pop);return a}
function render(){filters();$("grid").innerHTML=list().map(x=>`<article class="card"><div class="pic">${x.e}</div><div class="info"><h3>${x.n}</h3><p>${x.d}</p><div class="bottom"><span><b>${money(x.p)}</b> <span class="rating">★ ${x.r}</span></span><button class="add" data-add="${x.id}">ADD +</button></div></div></article>`).join("")||"<div class='empty' style='grid-column:1/-1'>No items found.</div>"}
function total(){return S.cart.reduce((a,x)=>a+x.p*x.q,0)}function save(){localStorage.setItem("pscart",JSON.stringify(S.cart));cart()}
function cart(){let sub=total(),tax=Math.round(sub*.05);$("count").textContent=S.cart.reduce((a,x)=>a+x.q,0);$("topTotal").textContent=money(sub+tax);$("sub").textContent=money(sub);$("tax").textContent=money(tax);$("grand").textContent=money(sub+tax);$("items").innerHTML=S.cart.length?S.cart.map(x=>`<div class="cartrow"><div class="emoji">${x.e}</div><div><h4>${x.n}</h4><small>${x.o}</small><div class="qty"><button data-dec="${x.k}">−</button><b>${x.q}</b><button data-inc="${x.k}">+</button></div></div><b>${money(x.p*x.q)}</b></div>`).join(""):"<div class='empty' style='border:0'>🛒<h3>Your cart is empty</h3><p>Add something delicious.</p></div>"}
function add(x,o="Classic",extra=0,q=1){let k=x.id+"-"+o,old=S.cart.find(y=>y.k===k);if(old)old.q+=q;else S.cart.push({...x,k,o,p:x.p+extra,q});save();toast(x.n+" added");openCart()}
function openCart(){$("drawer").classList.add("open");$("shade").classList.add("show")}function closeCart(){$("drawer").classList.remove("open");$("shade").classList.remove("show")}
function group(title,key,arr){return `<div class="group"><b>${title}</b><div class="opts">${arr.map((v,i)=>`<button class="opt ${i?"":"active"}" data-key="${key}" data-v="${v}">${v}</button>`).join("")}</div></div>`}
function customize(x){custom={x,size:"Regular",cheese:"None",extra:"None",sauce:"Classic",q:1};$("custom").innerHTML=`<div class="customhead"><div class="customemoji">${x.e}</div><div><small>${x.c}</small><h2>${x.n}</h2><p>${x.d}</p></div></div>${group("Size","size",["Regular","Large +₹40"])}${group("Cheese","cheese",["None","Cheddar +₹30","Mozzarella +₹30"])}${group("Extras","extra",["None","Extra Patty +₹80","Jalapeños +₹20","Crispy Onions +₹25"])}${group("Sauce","sauce",["Classic","BBQ","Spicy","Garlic"])}<div class="customfoot"><div class="qty"><button id="minus">−</button><b id="cq">1</b><button id="plus">+</button></div><strong id="cp">${money(x.p)}</strong><button class="btn pink" id="addCustom">Add to cart →</button></div>`;$("modal").classList.add("show");updatePrice()}
function updatePrice(){let z=custom.x.p+(custom.size.startsWith("Large")?40:0)+(custom.cheese.includes("30")?30:0)+(custom.extra.includes("80")?80:custom.extra.includes("20")?20:custom.extra.includes("25")?25:0);$("cp").textContent=money(z*custom.q)}
function checkout(){if(!S.cart.length){toast("Cart is empty");return}closeCart();$("summaryItems").innerHTML=S.cart.map(x=>`<div class="sumrow"><span>${x.q} × ${x.n}</span><b>${money(x.p*x.q)}</b></div>`).join("");$("checkoutTotal").textContent=money(total()+Math.round(total()*.05));$("checkout").classList.add("show")}
function track(){let o=JSON.parse(localStorage.getItem("psorder")||"null");if(!o){$("noOrder").classList.remove("hidden");$("trackCard").classList.add("hidden");return}$("noOrder").classList.add("hidden");$("trackCard").classList.remove("hidden");let stage=Math.min(3,Math.floor((Date.now()-o.time)/7000));let st=["Order received","Preparing your order","Order ready","Pickup time!"];$("oid").textContent=o.id;$("status").textContent=st[stage];$("eta").textContent=stage===3?"NOW":Math.max(1,8-stage*3)+" min";$("bar").style.width=((stage+1)*25)+"%";$("stages").innerHTML=st.map((x,i)=>`<span>${i<=stage?"✓":"○"} ${x}</span>`).join("");$("locationText").textContent=o.loc;$("slotText").textContent=o.slot;$("totalText").textContent=money(o.total)}
document.addEventListener("click",e=>{
if(e.target.dataset.cat){S.cat=e.target.dataset.cat;render()}
if(e.target.dataset.add)customize(menu.find(x=>x.id==e.target.dataset.add))
if(e.target.dataset.inc){let x=S.cart.find(x=>x.k===e.target.dataset.inc);x.q++;save()}
if(e.target.dataset.dec){let x=S.cart.find(x=>x.k===e.target.dataset.dec);x.q--;if(x.q<1)S.cart=S.cart.filter(y=>y.k!==x.k);save()}
if(e.target.id==="cartBtn"||e.target.id==="viewCart")openCart();if(e.target.id==="closeCart"||e.target.id==="shade")closeCart();if(e.target.id==="closeModal")$("modal").classList.remove("show");if(e.target.id==="checkoutBtn")checkout();if(e.target.id==="closeCheckout")$("checkout").classList.remove("show");
if(e.target.id==="theme"){S.theme=S.theme==="dark"?"light":"dark";theme()}
if(e.target.id==="demo")add(menu[11],"Demo combo");
if(e.target.id==="plus"){custom.q++;$("cq").textContent=custom.q;updatePrice()}if(e.target.id==="minus"){custom.q=Math.max(1,custom.q-1);$("cq").textContent=custom.q;updatePrice()}
if(e.target.dataset.key){custom[e.target.dataset.key]=e.target.dataset.v;document.querySelectorAll(`[data-key="${e.target.dataset.key}"]`).forEach(x=>x.classList.remove("active"));e.target.classList.add("active");updatePrice()}
if(e.target.id==="addCustom"){let ex=(custom.size.startsWith("Large")?40:0)+(custom.cheese.includes("30")?30:0)+(custom.extra.includes("80")?80:custom.extra.includes("20")?20:custom.extra.includes("25")?25:0);let o=[custom.size,custom.cheese,custom.extra,custom.sauce].filter(x=>!x.startsWith("None")).join(" • ")||"Classic";add(custom.x,o,ex,custom.q);$("modal").classList.remove("show")}
if(e.target.dataset.offer)add(menu[11],"Offer combo")
if(e.target.classList.contains("choice")){document.querySelectorAll(".choice").forEach(x=>x.classList.remove("active"));e.target.classList.add("active")}
if(e.target.closest(".pay")){document.querySelectorAll(".pay button").forEach(x=>x.classList.remove("active"));e.target.classList.add("active")}
if(e.target.id==="place"){let o={id:"#PS"+Math.floor(1000+Math.random()*9000),total:total()+Math.round(total()*.05),loc:$("loc").value,slot:$("slot").value,time:Date.now()};localStorage.setItem("psorder",JSON.stringify(o));S.cart=[];save();$("checkout").classList.remove("show");track();location.hash="track";toast("Order placed successfully ✨")}})
$("search").oninput=e=>{S.q=e.target.value;render()};$("sort").onchange=e=>{S.sort=e.target.value;render()};theme();render();cart();track();setInterval(track,1000);