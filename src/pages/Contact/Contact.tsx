import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Mensaje enviado con éxito. Te contactaremos pronto.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="page-container contact-page">
      <h1 className="page-title">Contacto</h1>

      <div className="contact-container">
        {/* Formulario de Contacto */}
        <div className="contact-form-section">
          <h2>Envíanos un Mensaje</h2>
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <label htmlFor="name">Nombre</label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Tu nombre"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Correo Electrónico</label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="tu@email.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Mensaje</label>
              <textarea
                id="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="¿En qué podemos ayudarte?"
                rows={5}
                required
              />
            </div>

            <button type="submit" className="btn-primary">
              Enviar Mensaje
            </button>
          </form>
        </div>

        {/* Información de la Empresa */}
        <div className="contact-info-section">
          <h2>Información de Contacto</h2>
          
          <div className="info-card">
            <p><strong>📍 Dirección:</strong></p>
            <p>INACAP Sede La Granja</p>
            <p>Av. Sta. Rosa 1234, La Granja</p>
          </div>

          <div className="info-card">
            <p><strong>📞 Teléfono:</strong></p>
            <p>+56 9 3104 6935</p>
          </div>

          <div className="info-card">
            <p><strong>📧 Correo:</strong></p>
            <p>jonathan.diaz47@inacapmail.cl</p>
          </div>

          <div className="info-card">
            <p><strong>🗺️ Ubicación:</strong></p>
            <div className="map-container">
              <iframe
                title="INACAP La Granja"
                className="map-embed"
                src="https://maps.google.com/maps?q=INACAP+La+Granja&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <p style={{ marginTop: 8 }}>
                <a
                  href="https://maps.google.com/maps?q=INACAP+La+Granja"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="map-link"
                >
                  Abrir en Google Maps (nueva pestaña)
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;