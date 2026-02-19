
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = { maxByteLength: 1446 };
FuzzerInjectionPoint(2);
let v4 = 0;
FuzzerInjectionPoint(3);
v4++;
FuzzerInjectionPoint(4);
const v6 = new SharedArrayBuffer(v4, v3);
FuzzerInjectionPoint(5);
const v7 = new Uint8Array(v6);
FuzzerInjectionPoint(6);
Object.values(v7);
FuzzerInjectionPoint(7);