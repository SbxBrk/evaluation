
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int8Array(Int8Array);
FuzzerInjectionPoint(2);
v1.byteLength;
FuzzerInjectionPoint(3);
const v3 = %WasmArray();
FuzzerInjectionPoint(4);