
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(7, { maxByteLength: 16 });
FuzzerInjectionPoint(2);
const v7 = new Uint8Array(v5);
FuzzerInjectionPoint(3);
v7[3] = "9223372036854775807";
FuzzerInjectionPoint(4);