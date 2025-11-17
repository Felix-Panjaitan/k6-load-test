import http from 'k6/http';
import { expect } from "https://jslib.k6.io/k6-testing/0.5.0/index.js";

export const options = {
  vus: 1000,
  duration: '3600s',
};

export default function() {
  let res = http.get('https://binus.edu');
  expect.soft(res.status).toBe(200);
}
