import { listar_clientes } from "../../Funcoes/Customers";
const url = "http://localhost:3000/usuarios"

//Lista todos clientes cadastrados 
export default function () {
    listar_clientes(url)
};
    
