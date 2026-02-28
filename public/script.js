const container = document.getElementById('eventos-container');

async function renderizar(eventos) {
    const container = document.getElementById('eventos-container');
    container.innerHTML = eventos.map(ev => {
        const lleno = ev.asistentes >= ev.cupoMaximo;
        return `
            <div class="card">
                <div>
                    <span class="badge">${ev.tipo}</span>
                    <h2>${ev.nombre}</h2>
                    <p>${ev.descripcion}</p>
                    <p class="info-cupos">
                        Asistentes: ${ev.asistentes} / ${ev.cupoMaximo}
                    </p>
                </div>
                
                <button 
                    class="${lleno ? 'btn-disabled' : 'btn-active'}"
                    ${lleno ? 'disabled' : ''}
                    onclick="inscribir('${ev._id}')">
                    ${lleno ? 'CUPO LLENO' : 'INSCRIBIRSE'}
                </button>
                
                <div id="error-${ev._id}" class="error-msg"></div>
            </div>
        `;
    }).join('');
}

window.inscribir = async (id) => {
    const msg = document.getElementById(`msg-${id}`);
    try {
        const res = await fetch(`/api/eventos/${id}/registro`, { method: 'PATCH' });
        const data = await res.json();

        if (!res.ok) {
            msg.innerText = data.mensaje;
            return;
        }
        cargarEventos();
    } catch (err) {
        console.error("Error al inscribir");
    }
};

renderizar();