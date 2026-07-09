*{
margin:0;
padding:0;
box-sizing:border-box;
font-family:Arial,sans-serif;
}

body{
background:#f2f6f8;
}

header{
display:flex;
justify-content:space-between;
align-items:center;
padding:20px;
background:#2ecc71;
color:white;
flex-wrap:wrap;
}

header input{
padding:10px;
width:250px;
border:none;
border-radius:5px;
}

.cart{
font-size:18px;
font-weight:bold;
}

.products{
display:grid;
grid-template-columns:repeat(auto-fit,minmax(250px,1fr));
gap:20px;
padding:30px;
}

.card{
background:white;
padding:15px;
border-radius:10px;
text-align:center;
box-shadow:0 4px 8px rgba(0,0,0,0.1);
transition:0.3s;
}

.card:hover{
transform:translateY(-5px);
}

.card img{
width:100%;
height:180px;
object-fit:cover;
border-radius:10px;
}

.card h3{
margin:10px 0;
}

.price{
color:#2ecc71;
font-size:20px;
font-weight:bold;
margin:10px 0;
}

button{
background:#3498db;
color:white;
border:none;
padding:10px 15px;
border-radius:5px;
cursor:pointer;
}

button:hover{
background:#2980b9;
}