
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = %WasmStruct();
FuzzerInjectionPoint(2);
const v4 = new ArrayBuffer(10);
FuzzerInjectionPoint(3);
try { v4.transfer(v1); } catch (e) {}
FuzzerInjectionPoint(4);
new DataView(v4, 10, Uint8Array);
FuzzerInjectionPoint(5);