
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(5);
FuzzerInjectionPoint(2);
v2[3] = v2;
FuzzerInjectionPoint(3);
const v7 = new SharedArrayBuffer(125, { maxByteLength: 125 });
FuzzerInjectionPoint(4);
const v9 = new Uint16Array(v7);
FuzzerInjectionPoint(5);
v9.set(v2);
FuzzerInjectionPoint(6);