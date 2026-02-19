
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = %WasmArray();
FuzzerInjectionPoint(2);
new Uint8Array(4294967297);
FuzzerInjectionPoint(3);
const t2 = ("FastCAPI").lastIndexOf();
FuzzerInjectionPoint(4);
delete t2.e;
FuzzerInjectionPoint(5);
new Uint8Array(4294967297);
FuzzerInjectionPoint(6);