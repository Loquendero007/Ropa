import { Link } from "react-router-dom";

export default function Contact() {

  return (
    <div style={{
      backgroundColor: "black",
      minHeight: "100vh",
      color: "white",
      fontFamily: "Arial",
      padding: "60px 30px"
    }}>

      {/* BOTON VOLVER */}

      <Link
        to="/"
        style={{
          color: "white",
          textDecoration: "none",
          fontSize: "18px"
        }}
      >
        ← Volver
      </Link>


      <div style={{
        textAlign: "center",
        marginTop: "50px"
      }}>

        <h1 style={{
          fontSize: "60px",
          marginBottom: "15px"
        }}>
          CONTACTO
        </h1>

        <p style={{
          color: "gray",
          fontSize: "20px"
        }}>
          Información oficial de la tienda.
        </p>

      </div>



      <div style={{
        display: "flex",
        justifyContent: "center",
        gap: "30px",
        flexWrap: "wrap",
        marginTop: "80px"
      }}>


        <div style={{
          backgroundColor: "#111",
          border: "1px solid #222",
          borderRadius: "15px",
          padding: "40px",
          width: "300px",
          textAlign: "center"
        }}>

          <h2 style={{
            marginBottom: "20px"
          }}>
            Teléfono
          </h2>

          <p style={{
            color: "gray",
            fontSize: "20px"
          }}>
            +52 653 103 7700
          </p>

        </div>


        <div style={{
          backgroundColor: "#111",
          border: "1px solid #222",
          borderRadius: "15px",
          padding: "40px",
          width: "300px",
          textAlign: "center"
        }}>

          <h2 style={{
            marginBottom: "20px"
          }}>
            Correo
          </h2>

          <p style={{
            color: "gray",
            fontSize: "20px"
          }}>
            ContactoInsano@gmail.com
          </p>

        </div>


        <div style={{
          backgroundColor: "#111",
          border: "1px solid #222",
          borderRadius: "15px",
          padding: "40px",
          width: "300px",
          textAlign: "center"
        }}>

          <h2 style={{
            marginBottom: "20px"
          }}>
            Ubicación
          </h2>

          <p style={{
            color: "gray",
            fontSize: "20px"
          }}>
            S.L.R.C,Sonora
          </p>

        </div>

      </div>

    </div>
  );
}