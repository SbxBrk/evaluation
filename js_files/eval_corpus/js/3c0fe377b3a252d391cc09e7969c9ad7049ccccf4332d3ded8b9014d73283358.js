
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = %WasmArray();
FuzzerInjectionPoint(2);
class C1 {

}
FuzzerInjectionPoint(4);
const v2 = C1.constructor;
FuzzerInjectionPoint(5);
try { v2(v0); } catch (e) {}