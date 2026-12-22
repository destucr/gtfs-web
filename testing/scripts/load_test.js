/**
 * Load Test — GTFS-Web API
 * Tool : k6  (https://k6.io)
 * Usage: k6 run testing/scripts/load_test.js
 *        BASE_URL=https://api.destucikal.site k6 run testing/scripts/load_test.js
 *
 * Skenario: 50 Virtual Users (VU) ditingkatkan secara bertahap selama 3 menit
 * Menguji 3 endpoint utama sesuai BAB IV tabel 4.22
 */
import http from 'k6/http';
import { check, sleep } from 'k6';
import { Rate, Trend } from 'k6/metrics';

const errorRate = new Rate('errors');
const routesDuration = new Trend('routes_duration');
const exportDuration = new Trend('export_duration');
const realtimeDuration = new Trend('realtime_duration');

export const options = {
  stages: [
    { duration: '30s', target: 10 },  // ramp up ke 10 VU
    { duration: '60s', target: 25 },  // ramp up ke 25 VU
    { duration: '60s', target: 50 },  // ramp up ke 50 VU (beban penuh)
    { duration: '30s', target: 0  },  // ramp down
  ],
  thresholds: {
    http_req_duration: ['p(95)<2000'],   // 95% respons < 2 detik
    errors:            ['rate<0.01'],    // error rate < 1%
  },
};

const BASE_URL = __ENV.BASE_URL || 'http://localhost:8080';

export default function () {
  // Endpoint 1: Daftar Rute
  const r1 = http.get(`${BASE_URL}/api/routes`);
  check(r1, { 'routes 200': (r) => r.status === 200 });
  errorRate.add(r1.status !== 200);
  routesDuration.add(r1.timings.duration);

  sleep(0.5);

  // Endpoint 2: Ekspor GTFS Bundle
  const r2 = http.get(`${BASE_URL}/api/export/gtfs`);
  check(r2, { 'export 200': (r) => r.status === 200 });
  errorRate.add(r2.status !== 200);
  exportDuration.add(r2.timings.duration);

  sleep(0.5);

  // Endpoint 3: Feed GTFS Realtime
  const r3 = http.get(`${BASE_URL}/api/realtime/vehicles`);
  check(r3, { 'realtime 200': (r) => r.status === 200 });
  errorRate.add(r3.status !== 200);
  realtimeDuration.add(r3.timings.duration);

  sleep(0.5);
}
