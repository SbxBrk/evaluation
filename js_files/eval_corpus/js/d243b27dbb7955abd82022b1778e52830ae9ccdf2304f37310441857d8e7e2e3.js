
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-3.6743148192009753e+307];
FuzzerInjectionPoint(2);
v0[0] = v0;
FuzzerInjectionPoint(3);
const v5 = new ArrayBuffer(4, { maxByteLength: 6 });
FuzzerInjectionPoint(4);
const v7 = new Float32Array(v5);
FuzzerInjectionPoint(5);
v7.set(v0);
FuzzerInjectionPoint(6);