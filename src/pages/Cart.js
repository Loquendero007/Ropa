import {
  Link,
  useLocation
} from "react-router-dom";

import {
  useEffect,
  useState
} from "react";

export default function Cart() {

  const location = useLocation();

  const [cart, setCart] = useState([]);

  useEffect(() => {

    const savedCart =
      JSON.parse(localStorage.getItem("cart")) || [];

    setCart(savedCart);

  }, []);

  /* TOTAL */

  const total = cart.reduce((acc, item) => {

    const number =
      parseInt(
        item.price.replace("$", "").replace(" MXN", "")
      );

    return acc + number;

  }, 0);

  /* COMPRAR TODO */

  const buyAll = () => {

    alert("Compra realizada correctamente");

    localStorage.removeItem("cart");

    setCart([]);

  };

  /* ELIMINAR PRODUCTO */

  const removeProduct = (index) => {

    const updatedCart = [...cart];

    updatedCart.splice(index, 1);

    setCart(updatedCart);

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );

  };

  return (
    <div style={{
      backgroundColor: "black",
      minHeight: "100vh",
      color: "white",
      padding: "40px",
      fontFamily: "Arial"
    }}>

      {/* BREADCRUMBS */}

      <div style={{
        marginBottom: "30px",
        paddingBottom: "15px",
        borderBottom: "1px solid #111"
      }}>

        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          color: "#888",
          fontSize: "15px"
        }}>

          <Link
            to="/"
            style={{
              color: "white",
              textDecoration: "none"
            }}
          >
            Inicio
          </Link>

          <span>/</span>

          <span style={{
            color: "#666"
          }}>
            {location.pathname.replace("/", "")}
          </span>

        </div>

      </div>

      {/* HEADER */}

      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "50px"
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

        <h1 style={{
          fontSize: "45px"
        }}>
          Tu Carrito
        </h1>

      </div>

      {/* CARRITO VACIO */}

      {cart.length === 0 && (

        <div style={{
          textAlign: "center",
          marginTop: "120px"
        }}>

          <h2 style={{
            color: "#888"
          }}>
            Tu carrito está vacío
          </h2>

        </div>

      )}

      {/* PRODUCTOS */}

      <div style={{
        display: "flex",
        flexDirection: "column",
        gap: "25px"
      }}>

        {cart.map((item, index) => (

          <div
            key={index}
            style={{
              backgroundColor: "#111",
              border: "1px solid #222",
              borderRadius: "18px",
              padding: "20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "20px"
            }}
          >

            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "20px"
            }}>

              <img
                src={item.image}
                alt={item.name}
                style={{
                  width: "120px",
                  height: "120px",
                  objectFit: "cover",
                  borderRadius: "12px"
                }}
              />

              <div>

                <h2>
                  {item.name}
                </h2>

                <p style={{
                  color: "#999"
                }}>
                  Talla: {item.size}
                </p>

                <h3>
                  {item.price}
                </h3>

              </div>

            </div>

            {/* BOTON ELIMINAR */}

            <button
              onClick={() =>
                removeProduct(index)
              }
              style={{
                backgroundColor: "#222",
                color: "white",
                border: "1px solid #444",
                padding: "14px 20px",
                borderRadius: "12px",
                cursor: "pointer",
                fontWeight: "bold"
              }}
            >
              Eliminar
            </button>

          </div>

        ))}

      </div>

      {/* TOTAL */}

      {cart.length > 0 && (

        <div style={{
          marginTop: "60px",
          backgroundColor: "#111",
          border: "1px solid #222",
          borderRadius: "18px",
          padding: "30px"
        }}>

          <h1 style={{
            marginBottom: "25px"
          }}>
            Total: ${total} MXN
          </h1>

          <button
            onClick={buyAll}
            style={{
              width: "100%",
              padding: "20px",
              backgroundColor: "white",
              color: "black",
              border: "none",
              borderRadius: "14px",
              fontSize: "18px",
              fontWeight: "bold",
              cursor: "pointer"
            }}
          >
            COMPRAR TODO
          </button>

        </div>

      )}

    </div>
  );
}