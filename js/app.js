const nombreInput = document.querySelector('#nombre');
const cursoInput = document.querySelector('#curso');
const fechaInput = document.querySelector('#fecha');
const imprimirBtn = document.querySelector('#imprimir-btn');
const certificadoNombre = document.querySelector('#certificado-nombre');
const certificadoCurso = document.querySelector('#certificado-curso');
const certificadoFecha = document.querySelector('#certificado-fecha');
const errorNombre = document.querySelector('#error-nombre');
const errorCurso = document.querySelector('#error-curso');
const errorFecha = document.querySelector('#error-fecha');

const updateCertificado = () => {
  certificadoNombre.innerText = nombreInput.value.trim() || '[Nombre del participante]';
  certificadoCurso.innerText = cursoInput.value.trim() || '[Nombre del curso]';
  certificadoFecha.innerText = fechaInput.value || '[Fecha de emisión]';
};

const validarCampos = () => {
  const nombreValido = nombreInput.value.trim().length > 0;
  const cursoValido = cursoInput.value.trim().length > 0;
  const fechaValido = fechaInput.value.trim().length > 0;

  errorNombre.style.display = nombreValido ? 'none' : 'block';
  errorCurso.style.display = cursoValido ? 'none' : 'block';
  errorFecha.style.display = fechaValido ? 'none' : 'block';

  nombreInput.classList.toggle('invalid', !nombreValido);
  cursoInput.classList.toggle('invalid', !cursoValido);
  fechaInput.classList.toggle('invalid', !fechaValido);

  return nombreValido && cursoValido && fechaValido;
};

nombreInput.addEventListener('input', () => {
  updateCertificado();
  validarCampos();
});

cursoInput.addEventListener('input', () => {
  updateCertificado();
  validarCampos();
});

fechaInput.addEventListener('input', () => {
  updateCertificado();
  validarCampos();
});

imprimirBtn.addEventListener('click', () => {
  if (!validarCampos()) {
    return;
  }

  window.print();
});

updateCertificado();
