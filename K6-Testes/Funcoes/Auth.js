import http from 'k6/http';
import { check } from 'k6';

const url_login =  'http://localhost:3000/login'
const headers_login = {
    'headers': {
        "Content-Type": "application/json",
        "Accept": "application/json"
    }
}
const payload = JSON.stringify(
    {
        "email": "admin@admin.com",
        "password": "admin123",
    }
) 

let token = ""
export function getToken() {
    if (token) return token;
    const res = http.post(url_login, payload, headers_login)  
    check (res, {
        "status auth deve ser 200": (r) => r.status === 200
    });
    const body = JSON.parse(res.body);
    token = body.authorization;
    return token;
}

