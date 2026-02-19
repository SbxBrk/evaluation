
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /Va{12z}/sg;
FuzzerInjectionPoint(2);
let v2;
FuzzerInjectionPoint(3);
try { v2 = v1.compile(-9, -9); } catch (e) {}
FuzzerInjectionPoint(4);
const v7 = new ArrayBuffer(7, { maxByteLength: 16 });
FuzzerInjectionPoint(5);
const v9 = new Uint8Array(v7);
FuzzerInjectionPoint(6);
v9[3] = v2;
FuzzerInjectionPoint(7);