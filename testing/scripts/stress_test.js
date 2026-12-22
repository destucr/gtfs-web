/**
 * Stress Test — GTFS-Web API
 * Tool : k6  (https://k6.io)
 * Usage: k6 run testing/scripts/stress_test.js
 *        BASE_URL=https://api.destucikal.site k6 run testing/scripts/stress_test.js
 *
 * Skenario: Menaikkan beban bertahap dari 25 → 200 VU dalam 7 fase
 * Tujuan  : Menemukan batas maksimum concurrent user sebelum degradasi
 * Sesuai BAB IV tabel 4.23
 */
import http from 'k6/http';
import { check, sleep } from 'k6';
import { Rate } from 'k6/metrics';

const errorRate = new Rate('errors');

export const options = {
  stages: [
    { duration: '30s', target: 25  },  // fase 1
    { duration: '30s', target: 50  },  // fase 2
    { duration: '30s', target: 75  },  // fase 3
    { duration: '30s', target: 100 },  // fase 4
    { duration: '30s', target: 150 },  // fase 5
    { duration: '30s', target: 200 },  // fase 6 — batas maksimum
    { duration: '30s', target: 0   },  // recovery
  ],
  thresholds: {
    http_req_duration: ['p(95)<5000'],
    errors:            ['rate<0.10'],   // toleransi error lebih longgar pada stress
  },
};

const BASE_URL = __ENV.BASE_URL || 'http://localhost:8080';

export default function () {
  // Fokus pada endpoint paling berat: ekspor GTFS dan realtime feed
  const r1 = http.get(`${BASE_URL}/api/routes`);
  check(r1, { 'routes ok': (r) => r.status === 200 });
  errorRate.add(r1.status !== 200);

  sleep(0.3);

  const r2 = http.get(`${BASE_URL}/api/realtime/vehicles`);
  check(r2, { 'realtime ok': (r) => r.status === 200 });
  errorRate.add(r2.status !== 200);

  sleep(0.3);
}
