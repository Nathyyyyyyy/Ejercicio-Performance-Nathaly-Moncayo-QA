import http from 'k6/http';
import { check, sleep } from 'k6';
import { SharedArray } from 'k6/data';
import papaparse from 'https://jslib.k6.io/papaparse/5.1.1/index.js';


const csvData = new SharedArray('users', function () {
  return papaparse.parse(open('./usuarios.csv'), { header: true }).data;
});


export const options = {

  scenarios: {
    login_load_test: {
      executor: 'constant-arrival-rate',
      rate: 20,           
      timeUnit: '1s',     
      duration: '60s',    
      preAllocatedVUs: 10, 
      maxVUs: 50,         
    },
  },

  thresholds: {

    'http_req_duration': ['p(95) <= 1500'],
    'checks': ['rate >= 0.97'],
    'http_req_failed': ['rate < 0.03'],
  },
};


export default function () {
  const user = csvData[__VU % csvData.length];

  const url = 'https://fakestoreapi.com/auth/login';
  const payload = JSON.stringify({
    username: user.user,
    password: user.passwd,
  });

  const params = {
    headers: {
      'Content-Type': 'application/json',
    },
 
  };

  const res = http.post(url, payload, params);

  check(res, {
    'Status es 200': (r) => r.status === 200,
    'Contiene el token de autenticación': (r) => r.json() && r.json().hasOwnProperty('token'),
  });

  sleep(0.5); 
}