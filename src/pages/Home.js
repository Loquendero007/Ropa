import {
  Link,
  useNavigate,
  useLocation
} from "react-router-dom";

import {
  useEffect,
  useState
} from "react";

export const products = [

  {
    id: 1,
    name: "Camisa Premium Blanca",
    price: "$899 MXN",
    sizes: ["S", "M", "L", "XL"],
    description:
      "Camisa elegante y minimalista ideal para salidas simples con amigos y diversión.",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1200&auto=format&fit=crop"
  },

  {
    id: 2,
    name: "Playera Negra Básica",
    price: "$349 MXN",
    sizes: ["M", "L", "XL"],
    description:
      "Playera cómoda para uso diario con estilo moderno.",
    image:
      "https://images.unsplash.com/photo-1503341504253-dff4815485f1?q=80&w=1200&auto=format&fit=crop"
  },

  {
    id: 3,
    name: "Chamarra Urbana",
    price: "$1499 MXN",
    sizes: ["S", "M", "L"],
    description:
      "Chamarra premium perfecta para clima frío y looks modernos.",
    image:
      "https://images.unsplash.com/photo-1523398002811-999ca8dec234?q=80&w=1200&auto=format&fit=crop"
  },

  {
    id: 4,
    name: "Pantalón Mezclilla",
    price: "$799 MXN",
    sizes: ["30", "32", "34", "36"],
    description:
      "Mezclilla moderna slim fit de alta calidad.",
    image:
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1200&auto=format&fit=crop"
  },

  {
    id: 5,
    name: "Gorra Clásica",
    price: "$399 MXN",
    sizes: ["Unitalla"],
    description:
      "Gorra clásica urbana premium.",
    image:
      "https://images.unsplash.com/photo-1521369909029-2afed882baee?q=80&w=1200&auto=format&fit=crop"
  },

  {
    id: 6,
    name: "Tenis Urbanos",
    price: "$1899 MXN",
    sizes: ["25", "26", "27", "28"],
    description:
      "Tenis modernos para outfit urbano.",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop"
  }

];

export default function Home() {

  const navigate = useNavigate();

  const location = useLocation();

  /* CARRITO */

  const [cart, setCart] = useState([]);

  useEffect(() => {

    const savedCart =
      JSON.parse(localStorage.getItem("cart")) || [];

    setCart(savedCart);

  }, []);

  /* CARRUSEL */

  const banners = [
    "/banner1.jpg",
    "/banner2.jpg",
    "/banner3.jpg"
  ];

  const [currentImage, setCurrentImage] = useState(0);

  const nextSlide = () => {

    if (currentImage === banners.length - 1) {

      setCurrentImage(0);

    } else {

      setCurrentImage(currentImage + 1);

    }

  };

  const prevSlide = () => {

    if (currentImage === 0) {

      setCurrentImage(banners.length - 1);

    } else {

      setCurrentImage(currentImage - 1);

    }

  };

  return (
    <div style={{
      backgroundColor: "black",
      minHeight: "100vh",
      color: "white",
      fontFamily: "Arial"
    }}>

      {/* NAVBAR */}

      <nav style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "20px 40px",
        borderBottom: "1px solid #222",
        position: "sticky",
        top: "0",
        backgroundColor: "black",
        zIndex: "1000"
      }}>

        {/* LOGO */}

        <img
          src="/logo.png"
          alt="Logo"
          style={{
            width: "90px",
            objectFit: "contain"
          }}
        />

        {/* MENU */}

        <div style={{
          position: "absolute",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: "40px"
        }}>

          <Link
            to="/"
            style={{
              color: "white",
              textDecoration: "none",
              fontWeight: "bold"
            }}
          >
            Inicio
          </Link>

          <Link
            to="/contact"
            style={{
              color: "gray",
              textDecoration: "none"
            }}
          >
            Contactos
          </Link>

        </div>

        {/* CARRITO */}

        <Link
          to="/cart"
          style={{
            textDecoration: "none"
          }}
        >

          <div style={{
            backgroundColor: "#111",
            border: "1px solid #333",
            borderRadius: "12px",
            padding: "10px 18px",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            color: "white"
          }}>
            🛒

            <span style={{
              fontWeight: "bold"
            }}>
              {cart.length}
            </span>

          </div>

        </Link>

      </nav>

      {/* BREADCRUMBS */}

      <div style={{
        padding: "18px 40px",
        borderBottom: "1px solid #111",
        backgroundColor: "#0a0a0a"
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
            {location.pathname === "/"
              ? "Home"
              : location.pathname.replace("/", "")
            }
          </span>

        </div>

      </div>

      {/* HERO */}

      <section style={{
        textAlign: "center",
        padding: "90px 20px 50px"
      }}>

        <h1 style={{
          fontSize: "70px",
          marginBottom: "20px"
        }}>
          ROPA INSANA
        </h1>

        <p style={{
          color: "#999",
          fontSize: "22px",
          maxWidth: "900px",
          margin: "0 auto",
          lineHeight: "1.7"
        }}>
          Ropa con buenos estilos para gente con estilo.
          Sal a la calle y desprende toda esa insanidad con nuestra ropa.
        </p>

      </section>

      {/* CARRUSEL */}

      <section style={{
        width: "90%",
        margin: "auto",
        position: "relative",
        marginBottom: "80px"
      }}>

        <img
          src={banners[currentImage]}
          alt="Banner"
          style={{
            width: "100%",
            height: "500px",
            objectFit: "cover",
            borderRadius: "20px"
          }}
        />

        {/* BOTON IZQUIERDO */}

        <button
          onClick={prevSlide}
          style={{
            position: "absolute",
            top: "50%",
            left: "20px",
            transform: "translateY(-50%)",
            width: "55px",
            height: "55px",
            borderRadius: "50%",
            border: "none",
            backgroundColor: "rgba(0,0,0,0.5)",
            color: "white",
            fontSize: "28px",
            cursor: "pointer"
          }}
        >
          ‹
        </button>

        {/* BOTON DERECHO */}

        <button
          onClick={nextSlide}
          style={{
            position: "absolute",
            top: "50%",
            right: "20px",
            transform: "translateY(-50%)",
            width: "55px",
            height: "55px",
            borderRadius: "50%",
            border: "none",
            backgroundColor: "rgba(0,0,0,0.5)",
            color: "white",
            fontSize: "28px",
            cursor: "pointer"
          }}
        >
          ›
        </button>

      </section>

      {/* PRODUCTOS */}

      <section style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
        gap: "25px",
        padding: "40px",
        maxWidth: "1400px",
        margin: "0 auto"
      }}>

        {products.map((product) => (

          <div
            key={product.id}
            style={{
              backgroundColor: "#111",
              borderRadius: "15px",
              overflow: "hidden",
              border: "1px solid #222",
              transition: "0.3s"
            }}
          >

            {/* IMAGEN */}

            <img
              src={product.image}
              alt={product.name}
              style={{
                width: "100%",
                height: "320px",
                objectFit: "cover"
              }}
            />

            {/* INFO */}

            <div style={{
              padding: "20px"
            }}>

              <h2>
                {product.name}
              </h2>

              <h3>
                {product.price}
              </h3>

              <p style={{
                color: "#999",
                marginBottom: "20px",
                lineHeight: "1.6"
              }}>
                {product.description}
              </p>

              {/* BOTON */}

              <button
                onClick={() =>
                  navigate(`/product/${product.id}`)
                }
                style={{
                  width: "100%",
                  padding: "14px",
                  backgroundColor: "white",
                  border: "none",
                  borderRadius: "10px",
                  fontWeight: "bold",
                  cursor: "pointer",
                  fontSize: "15px"
                }}
              >
                VER DETALLES
              </button>

            </div>

          </div>

        ))}

      </section>

      {/* FOOTER */}

      <footer style={{
        borderTop: "1px solid #222",
        marginTop: "60px",
        padding: "35px",
        textAlign: "center",
        color: "#777"
      }}>

        © 2026 Ropa Insana — Levi Enrique Samaniego Sanchez

      </footer>

    </div>
  );
}