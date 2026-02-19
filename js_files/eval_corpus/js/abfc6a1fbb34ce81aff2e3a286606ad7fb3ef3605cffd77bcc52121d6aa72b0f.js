
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v3 = this.WebAssembly.Exception;
FuzzerInjectionPoint(4);
try { new v3(C0); } catch (e) {}