
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(8, { maxByteLength: 8 });
FuzzerInjectionPoint(2);
const v7 = new Float32Array(v5);
FuzzerInjectionPoint(3);
v7[1] = "-9007199254740991";
FuzzerInjectionPoint(4);
const v9 = new Uint8Array(8, 8, 8);
FuzzerInjectionPoint(5);
const t4 = v9.constructor;
FuzzerInjectionPoint(6);
new t4(v7);
FuzzerInjectionPoint(7);