function validarEmails() {
  const input = document.getElementById('emailInput').value.trim();

  if (input === '') {
    alert('Ingrese un mail');
    return;
  }

  const correos = input.split('\n').map(c => c.trim()).filter(c => c !== '');
  const listaValidos = document.getElementById('listaValidos');
  const listaInvalidos = document.getElementById('listaInvalidos');

  listaValidos.innerHTML = '';
  listaInvalidos.innerHTML = '';

  const dominiosValidos = [
    'gmail.com',
    'hotmail.com',
    'outlook.com',
    'yahoo.com',
    'live.com',
    'icloud.com', 
    'hotmail.es'
  ];

  correos.forEach(email => {
    const errores = [];

    // Longitud máxima
    if (email.length > 64) {
      errores.push('Supera los 64 caracteres permitidos.');
    }

    if (email.includes(' ')) {
      errores.push('Contiene espacios');
    }

    const partes = email.split('@');
    if (partes.length !== 2) {
      errores.push('Debe contener exactamente una "@".');
    } else {
      const [usuario, dominio] = partes;

      if (!usuario) errores.push('No tiene parte antes de la "@".');
      if (!dominio) errores.push('No tiene parte después de la "@".');

      // Solo un punto en el dominio
      const partesDominio = dominio.split('.');
      if (partesDominio.length !== 2) {
        errores.push('El dominio debe contener un solo punto (ej: gmail.com).');
      }

      // Dominio permitido
      if (!dominiosValidos.includes(dominio)) {
        errores.push('Dominio no permitido. Use uno como gmail.com, hotmail.com, etc.');
      }

      if (email.startsWith('@') || email.endsWith('@')) {
        errores.push('No debe comenzar o terminar con "@".');
      }

      if (email.startsWith('.') || email.endsWith('.')) {
        errores.push('No debe comenzar o terminar con ".".');
      }

      if (/[^a-zA-Z0-9@._-]/.test(email)) {
        errores.push('Contiene caracteres inválidos.');
      }
    }

    if (errores.length === 0) {
      const li = document.createElement('li');
      li.textContent = email;
      listaValidos.appendChild(li);
    } else {
      const li = document.createElement('li');
      li.innerHTML = `<strong>${email}</strong>: ${errores.join(', ')}`;
      listaInvalidos.appendChild(li);
    }
  });
}
