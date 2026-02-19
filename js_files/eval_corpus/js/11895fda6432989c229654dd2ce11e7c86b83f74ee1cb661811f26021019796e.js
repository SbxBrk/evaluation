
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(129, { maxByteLength: 155 });
FuzzerInjectionPoint(2);
const v7 = new Uint16Array(v5);
FuzzerInjectionPoint(3);
v7.includes(1000);
FuzzerInjectionPoint(4);