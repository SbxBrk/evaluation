
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int8Array();
FuzzerInjectionPoint(2);
const v2 = v1.__proto__;
FuzzerInjectionPoint(3);
const v3 = %WasmStruct();
FuzzerInjectionPoint(4);
v2.__proto__ = v3;
FuzzerInjectionPoint(5);