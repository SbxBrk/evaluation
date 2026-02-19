
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new ArrayBuffer(7, { maxByteLength: 7 });
FuzzerInjectionPoint(2);
const v7 = new Uint8Array(v6);
FuzzerInjectionPoint(3);
v7.includes(7.05393637356077);
FuzzerInjectionPoint(4);