
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(16, { maxByteLength: 2834722583 });
FuzzerInjectionPoint(2);
const v7 = new Uint16Array(v5);
FuzzerInjectionPoint(3);
v7.includes(-51237);
FuzzerInjectionPoint(4);