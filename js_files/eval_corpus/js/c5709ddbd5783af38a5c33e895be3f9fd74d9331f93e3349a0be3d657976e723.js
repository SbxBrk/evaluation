
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(49);
FuzzerInjectionPoint(2);
class C3 {

}
FuzzerInjectionPoint(4);
C3.builtins = Float32Array;
FuzzerInjectionPoint(5);
this.WebAssembly.validate(v2, C3);