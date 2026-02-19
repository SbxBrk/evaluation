
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new SharedArrayBuffer(127, { maxByteLength: 1326810309 });
FuzzerInjectionPoint(2);
const v8 = new Float32Array(v6);
FuzzerInjectionPoint(3);
const v9 = new Uint32Array(v6);
FuzzerInjectionPoint(4);
v8[5] = 972;
FuzzerInjectionPoint(5);
4294967297 + v9;
FuzzerInjectionPoint(6);