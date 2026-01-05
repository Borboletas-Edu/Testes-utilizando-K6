import http from "k6/http";
import { check } from "k6";

//Cadastrar um cliente
export function cadastrar_cliente(base_url, nome, email, password, admin) {

    const payload = JSON.stringify({
        "nome": nome,
        "email": email,
        "password": password,
        "administrador": admin
    });

    const headers = {
        "Content-Type": "application/json",
        "Accept": "application/json"
    };

    const res = http.post(base_url, payload, { headers });

    check(res, {
        "status cadastro do cliente deve ser 201": (r) => r.status === 201
    });
}

//Buscar clientes (todos)
export function listar_clientes(base_url) {

    const res = http.get(base_url);

    check(res, {
        "Status deve ser 200": (r) => r.status === 200
    });
}

//Buscas cliente especifico

export function listar_clientes_ind(base_url, cliente_id) {
    
    const res = http.put(`${base_url}/${cliente_id}`);
    
    check(res, {
        "Status deve ser 200": (r) => r.status === 200
    });
}

//Atulizar dados de um cliente

export function atualizar_cliente(base_url, cliente_id, nome, email) {

    const payload = JSON.stringify({
        "nome": nome,
        "email": email,
        "password": "123",
        "administrador": "false"
    });

     const headers = {
        "Content-Type": "application/json",
        "Accept": "application/json"
    };

    const res = http.put(`${base_url}/${cliente_id}`, payload, { headers });

    check(res, {
        "Status deve ser 201": (r) => r.status === 201
    });

}

//Deletar um cliente
