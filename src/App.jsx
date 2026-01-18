import './App.css'

function App() {

  const telefono = '573132012218'

  const productos = [
    {
      nombre: 'Hamburguesa Sola',
      descripcion: 'Hamburguesa artesanal clásica',
      precio: '10.000 COP',
      img: 'https://images.unsplash.com/photo-1550547660-d9450f859349'
    },
    {
      nombre: 'Hamburguesa + Gaseosa',
      descripcion: 'Hamburguesa con bebida incluida',
      precio: '15.000 COP',
      img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd'
    },
    {
      nombre: 'Combo Pareja',
      descripcion: '2 hamburguesas + gaseosa',
      precio: '25.000 COP',
      img: 'https://images.unsplash.com/photo-1550317138-10000687a72b'
    }
  ]

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#16ad4b',
      backgroundImage: `
        repeating-linear-gradient(
          45deg,
          rgba(255,255,255,0.05),
          rgba(255,255,255,0.05) 10px,
          rgba(0,0,0,0.05) 10px,
          rgba(0,0,0,0.05) 20px
        )
      `,
      display: 'flex',
      justifyContent: 'center',
      padding: '20px'
    }}>

      <div style={{
        maxWidth: '420px',
        width: '100%',
        fontFamily: '"Le Petit Cochon", cursive'
      }}>

        {/* TITULO */}
        <h1 style={{
          textAlign: 'center',
          fontSize: '32px',
          marginBottom: '20px'
        }}>
          <span style={{ color: '#ffffff' }}>Combos de </span>
          <span style={{ color: '#ff784d' }}>la semana</span>
        </h1>

        {/* TARJETAS */}
        {productos.map((item, index) => {

          const mensaje = `Hola 👋 quiero pedir:\n\n🍔 *${item.nombre}*\n💰 Precio: *$${item.precio}*`

          const linkWhatsapp = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`

          return (
            <div
              key={index}
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '14px',
                overflow: 'hidden',
                display: 'flex',
                marginBottom: '16px',
                transition: 'transform 0.3s ease',
              }}
              onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
            >
              {/* IMAGEN */}
              <img
                src={item.img}
                alt={item.nombre}
                style={{
                  width: '50%',
                  objectFit: 'cover'
                }}
              />

              {/* INFO */}
              <div style={{
                width: '50%',
                padding: '10px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}>
                <div>
                  <h3 style={{
                    color: '#ff784d',
                    fontSize: '18px',
                    margin: '0 0 6px 0'
                  }}>
                    {item.nombre}
                  </h3>

                  <p style={{
                    color: '#16ad4b',
                    fontSize: '14px',
                    margin: '0 0 8px 0'
                  }}>
                    {item.descripcion}
                  </p>

                  <strong style={{ fontSize: '16px' }}>
                    ${item.precio}
                  </strong>
                </div>

                {/* BOTON PEDIR */}
                <a
                  href={linkWhatsapp}
                  style={{
                    marginTop: '10px',
                    backgroundColor: '#25D366',
                    color: '#ffffff',
                    textAlign: 'center',
                    padding: '8px',
                    borderRadius: '8px',
                    textDecoration: 'none',
                    fontSize: '14px'
                  }}
                >
                  Pedir 📲
                </a>
              </div>
            </div>
          )
        })}

      </div>
    </div>
  )
}

export default App
