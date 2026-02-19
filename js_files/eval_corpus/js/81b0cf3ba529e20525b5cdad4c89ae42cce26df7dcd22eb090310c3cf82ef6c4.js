
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = %WasmStruct();
FuzzerInjectionPoint(2);
class C1 {

}
FuzzerInjectionPoint(4);
try { C1.__lookupGetter__(v0); } catch (e) {}