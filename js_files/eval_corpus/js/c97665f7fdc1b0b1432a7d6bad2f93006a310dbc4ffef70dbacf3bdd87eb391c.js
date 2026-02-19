
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Date();
FuzzerInjectionPoint(2);
const v2 = v1.setFullYear();
FuzzerInjectionPoint(3);
const v7 = new ArrayBuffer(129, { maxByteLength: 155 });
FuzzerInjectionPoint(4);
const v9 = new Uint16Array(v7);
FuzzerInjectionPoint(5);
v9.includes(v2);
FuzzerInjectionPoint(6);