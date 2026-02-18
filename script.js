const campoId = document.getElementById('campo-id');
const botonBuscar = document.getElementById('boton-buscar');
const areaResultado = document.getElementById('area-resultado');

const usuariosSimulados = [
    { id: 1, nombre: "Juan Pérez", email: "juan.perez@example.com", edad: 28 },
    { id: 2, nombre: "María Gómez", email: "maria.gomez@example.com", edad: 32 },
    { id: 3, nombre: "Carlos Rodríguez", email: "carlos.rodriguez@example.com", edad: 25 },
    { id: 4, nombre: "Laura Martínez", email: "laura.martinez@example.com", edad: 30 },
    { id: 5, nombre: "Andrés López", email: "andres.lopez@example.com", edad: 27 }
];

function buscarUsuario(id) {
    const promesa = new Promise(function(resolve, reject) {
        
        setTimeout(function() {
            
            const idNumero = Number(id);
            
            let usuarioEncontrado = null;
            let i = 0;
            while (i < usuariosSimulados.length) {
                if (usuariosSimulados[i].id === idNumero) {
                    usuarioEncontrado = usuariosSimulados[i];
                }
                i = i + 1;
            }
            
            if (usuarioEncontrado !== null) {
                resolve(usuarioEncontrado);
            } else {
                reject("Usuario no encontrado");
            }
            
        }, 2000);
        
    });
    
    return promesa;
}

function mostrarCargando() {
    areaResultado.innerHTML = '';
    
    const mensajeCargando = document.createElement('p');
    mensajeCargando.className = 'mensaje-cargando';
    mensajeCargando.textContent = 'Buscando usuario...';
    
    areaResultado.appendChild(mensajeCargando);
}

function mostrarUsuario(usuario) {
    areaResultado.innerHTML = '';
    
    const contenedorDatos = document.createElement('div');
    contenedorDatos.className = 'datos-usuario';
    
    const titulo = document.createElement('h2');
    titulo.textContent = 'Usuario Encontrado';
    
    const parrafoId = document.createElement('p');
    const negritaId = document.createElement('strong');
    negritaId.textContent = 'ID: ';
    parrafoId.appendChild(negritaId);
    parrafoId.appendChild(document.createTextNode(usuario.id));
    
    const parrafoNombre = document.createElement('p');
    const negritaNombre = document.createElement('strong');
    negritaNombre.textContent = 'Nombre: ';
    parrafoNombre.appendChild(negritaNombre);
    parrafoNombre.appendChild(document.createTextNode(usuario.nombre));
    
    const parrafoEmail = document.createElement('p');
    const negritaEmail = document.createElement('strong');
    negritaEmail.textContent = 'Email: ';
    parrafoEmail.appendChild(negritaEmail);
    parrafoEmail.appendChild(document.createTextNode(usuario.email));
    
    const parrafoEdad = document.createElement('p');
    const negritaEdad = document.createElement('strong');
    negritaEdad.textContent = 'Edad: ';
    parrafoEdad.appendChild(negritaEdad);
    parrafoEdad.appendChild(document.createTextNode(usuario.edad + ' años'));
    
    contenedorDatos.appendChild(titulo);
    contenedorDatos.appendChild(parrafoId);
    contenedorDatos.appendChild(parrafoNombre);
    contenedorDatos.appendChild(parrafoEmail);
    contenedorDatos.appendChild(parrafoEdad);
    
    areaResultado.appendChild(contenedorDatos);
}

function mostrarError(mensajeError) {
    areaResultado.innerHTML = '';
    
    const parrafoError = document.createElement('p');
    parrafoError.className = 'mensaje-error';
    parrafoError.textContent = mensajeError;
    
    areaResultado.appendChild(parrafoError);
}

function realizarBusqueda() {
    const idIngresado = campoId.value;
    
    if (idIngresado === "") {
        alert("Por favor ingrese un ID");
        return;
    }
    
    mostrarCargando();
    
    buscarUsuario(idIngresado)
        .then(function(usuario) {
            mostrarUsuario(usuario);
        })
        .catch(function(error) {
            mostrarError(error);
        })
        .finally(function() {
            console.log("Búsqueda finalizada");
        });
}

botonBuscar.onclick = function() {
    realizarBusqueda();
};