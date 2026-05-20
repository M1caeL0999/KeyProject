document.addEventListener("DOMContentLoaded", () => {
    const keyForm = document.getElementById("keyForm");
    const tableBody = document.getElementById("tableBody");

    
    let listaAgendamentos = JSON.parse(localStorage.getItem("keyControl_records")) || [];

    
    function renderizarTabela() {
        
        tableBody.innerHTML = "";

        
        if (listaAgendamentos.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: #94a3b8;">Nenhum agendamento registrado até o momento.</td></tr>`;
            return;
        }

        
        listaAgendamentos.forEach((registro, index) => {
            const tr = document.createElement("tr");

            tr.innerHTML = `
                <td>${registro.setor}</td>
                <td>${registro.sala}</td>
                <td>${registro.responsavel}</td>
                <td>${registro.turno}</td>
                <td>${registro.horaRetirada}</td>
                <td>${registro.horaEntrega}</td>
                <td>
                    <button class="btn-remover" data-index="${index}">Remover</button>
                </td>
            `;

            tableBody.appendChild(tr);
        });

        
        adicionarEventosRemover();
    }

    
    keyForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const setor = document.getElementById("setor").value.trim();
        const sala = document.getElementById("sala").value.trim();
        const responsavel = document.getElementById("responsavel").value.trim();
        const turno = document.querySelector('input[name="turno"]:checked').value;
        const horaRetirada = document.getElementById("horaRetirada").value;
        const horaEntrega = document.getElementById("horaEntrega").value;

        
        const novoAgendamento = {
            setor,
            sala,
            responsavel,
            turno,
            horaRetirada,
            horaEntrega
        };

        
        listaAgendamentos.push(novoAgendamento);

        
        localStorage.setItem("keyControl_records", JSON.stringify(listaAgendamentos));

        
        renderizarTabela();

        
        keyForm.reset();
    });


    function adicionarEventosRemover() {
        const botoesRemover = document.querySelectorAll(".btn-remover");
        
        botoesRemover.forEach(botao => {
            botao.addEventListener("click", (e) => {
                
                const index = e.target.getAttribute("data-index");

                
                listaAgendamentos.splice(index, 1);

                
                localStorage.setItem("keyControl_records", JSON.stringify(listaAgendamentos));

                
                renderizarTabela();
            });
        });
    }

    
    renderizarTabela();
});