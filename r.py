from flask import Flask, jsonify, render_template, request

app = Flask(__name__)

# Dummy in-memory “database”
products = [
    {
        "id": 1,
        "name": "Paracetamol 500mg",
        "price": 50,
        "description": "Pain reliever and fever reducer.",
        "image": "https://via.placeholder.com/150?text=Paracetamol",
        "category": "Tablets"
    },
    {
        "id": 2,
        "name": "Vitamin C Tablets",
        "price": 120,
        "description": "Boosts immunity and overall health.",
        "image": "https://via.placeholder.com/150?text=Vitamin+C",
        "category": "Supplements"
    },
    {
        "id": 3,
        "name": "Cough Syrup 100ml",
        "price": 90,
        "description": "Relief for dry and wet cough.",
        "image": "https://via.placeholder.com/150?text=Cough+Syrup",
        "category": "Syrup"
    }
]

cart = []  # simple in-memory cart

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/api/products")
def get_products():
    return jsonify(products)

@app.route("/api/cart", methods=["GET", "POST", "DELETE"])
def handle_cart():
    global cart
    if request.method == "GET":
        return jsonify(cart)

    if request.method == "POST":
        data = request.get_json()
        product_id = data.get("product_id")
        # find product
        for p in products:
            if p["id"] == product_id:
                cart.append(p)
                break
        return jsonify({"message": "Added to cart", "cart": cart})

    if request.method == "DELETE":
        cart = []
        return jsonify({"message": "Cart cleared"})

if __name__ == "__main__":
    app.run(debug=True)