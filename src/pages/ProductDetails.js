import { useParams, Link } from "react-router-dom";

import { useState } from "react";

import { products } from "./Home";

export default function ProductDetails() {

  const { id } = useParams();

  const [selectedSize, setSelectedSize] =
    useState("");

  const product = products.find(
    (p) => p.id === parseInt(id)
  );

  if (!product) {

    return (
      <div style={{
        backgroundColor: "black",
        minHeight: "100vh",
        color: "white",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial"
      }}>
        <h1>Producto no encontrado</h1>
      </div>
    );

  }

  const addToCart = () => {

    const currentCart =
      JSON.parse(localStorage.getItem("cart")) || [];

    const newProduct = {
      id: product.id,
      name: product.name,
      price: product.price,
      size: selectedSize,
      image: product.image
    };

    currentCart.push(newProduct);

    localStorage.setItem(
      "cart",
      JSON.stringify(currentCart)
    );

    alert(
      `${product.name} talla ${selectedSize} agregado al carrito`
    );

  };

  return (
    <div style={{
      backgroundColor: "black",
      minHeight: "100vh",
      color: "white",
      padding: "50px",
      fontFamily: "Arial"
    }}>

      {/* NAVBAR */}

      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "40px"
      }}>

        <Link
          to="/"
          style={{
            textDecoration: "none"
          }}
        >

          <button style={{
            backgroundColor: "#111",
            border: "1px solid #333",
            color: "white",
            padding: "14px 24px",
            borderRadius: "12px",
            cursor: "pointer",
            fontSize: "16px"
          }}>
            ← Volver
          </button>

        </Link>

      </div>



      <div style={{
        display: "flex",
        gap: "70px",
        flexWrap: "wrap",
        justifyContent: "center",
        alignItems: "center"
      }}>


        <div style={{
          backgroundColor: "#111",
          border: "1px solid #222",
          borderRadius: "20px",
          padding: "20px"
        }}>

          <img
            src={product.image}
            alt={product.name}
            style={{
              width: "500px",
              maxWidth: "100%",
              borderRadius: "15px",
              objectFit: "cover"
            }}
          />

        </div>


        <div style={{
          maxWidth: "500px"
        }}>

          <h1 style={{
            fontSize: "55px",
            marginBottom: "20px"
          }}>
            {product.name}
          </h1>

          <h2 style={{
            color: "#ddd",
            marginBottom: "25px",
            fontSize: "35px"
          }}>
            {product.price}
          </h2>

          <p style={{
            color: "#999",
            lineHeight: "1.8",
            marginBottom: "40px",
            fontSize: "18px"
          }}>
            {product.description}
          </p>


          <h3 style={{
            marginBottom: "20px"
          }}>
            Selecciona tu talla
          </h3>

          <div style={{
            display: "flex",
            gap: "15px",
            marginBottom: "40px",
            flexWrap: "wrap"
          }}>

            {product.sizes.map((size) => (

              <button
                key={size}
                onClick={() =>
                  setSelectedSize(size)
                }
                style={{
                  padding: "15px 24px",
                  borderRadius: "12px",
                  border:
                    selectedSize === size
                      ? "2px solid white"
                      : "1px solid #444",

                  backgroundColor:
                    selectedSize === size
                      ? "white"
                      : "#111",

                  color:
                    selectedSize === size
                      ? "black"
                      : "white",

                  cursor: "pointer",
                  fontWeight: "bold"
                }}
              >
                {size}
              </button>

            ))}

          </div>


          {selectedSize && (

            <button
              onClick={addToCart}
              style={{
                width: "100%",
                padding: "18px",
                backgroundColor: "white",
                color: "black",
                border: "none",
                borderRadius: "14px",
                fontSize: "18px",
                fontWeight: "bold",
                cursor: "pointer"
              }}
            >
              COMPRAR TALLA {selectedSize}
            </button>

          )}

        </div>

      </div>

    </div>
  );
}