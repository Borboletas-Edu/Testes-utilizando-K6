import http from 'k6/http'
import { check } from 'k6'
import { getToken } from '../Funcoes/Auth.js'


//Cadastrar um produto
export function cadastrar_produto(base_url, nome_produto, preço_produto, desc_produto, quant_produto){
    const token = getToken()
    const payload = JSON.stringify({
        "nome": nome_produto,
        "preco": preço_produto,
        "descricao": desc_produto,
        "quantidade": quant_produto
    });

    const headers = {
        Authorization: token,
        "Content-Type": "application/json",
        "Accept": "application/json"
    };

    const res = http.post(base_url, payload, {headers} )
    console.log(res)
    check(res, {
        "status - cadastro do produto deve ser 201": (r) => r.status === 201
    }); //Essa parte do código pode ser alterada no futuro para abranger mais casos de teste
}


//Listar produtos
export function listar_produtos(url){
    const resp = http.get(url)
    console.log(resp)
    check(resp, {
        'status deve ser 200': (r) => r.status === 200
    });
};

//Listar um produto por ID

export function listar_produtos_id(url, id){
    const resp = http.get(`${url}/`+`${id}`)
    console.log(resp)
    check(resp, {
        'status deve ser 200': (r) => r.status === 200
    });
};



