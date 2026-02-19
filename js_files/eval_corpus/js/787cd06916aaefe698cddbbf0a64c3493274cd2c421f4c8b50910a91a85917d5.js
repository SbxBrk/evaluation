
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v3 = new Float32Array(91);
FuzzerInjectionPoint(4);
this.WebAssembly.validate(v3, C0);