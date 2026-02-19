
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = %WasmStruct();
FuzzerInjectionPoint(2);
const v5 = new SharedArrayBuffer(862, { maxByteLength: 862 });
FuzzerInjectionPoint(3);
new DataView(v5);
FuzzerInjectionPoint(4);