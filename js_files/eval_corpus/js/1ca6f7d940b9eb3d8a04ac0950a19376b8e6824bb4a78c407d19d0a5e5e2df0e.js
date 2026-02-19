
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = { maxByteLength: 1446 };
FuzzerInjectionPoint(2);
let v4 = 0;
FuzzerInjectionPoint(3);
v4++;
FuzzerInjectionPoint(4);
v4++;
FuzzerInjectionPoint(5);
const v7 = new SharedArrayBuffer(v4, v3);
FuzzerInjectionPoint(6);
const v8 = new Uint8Array(v7);
FuzzerInjectionPoint(7);
Object.values(v8);
FuzzerInjectionPoint(8);