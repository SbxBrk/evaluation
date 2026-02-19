
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = %WasmStruct();
FuzzerInjectionPoint(4);
const v3 = ({}).constructor;
FuzzerInjectionPoint(5);
try { v3.setPrototypeOf(v1, C0); } catch (e) {}