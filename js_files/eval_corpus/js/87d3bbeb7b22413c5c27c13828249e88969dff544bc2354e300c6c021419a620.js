
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v3 = new Float32Array(49);
FuzzerInjectionPoint(4);
class C4 {

}
FuzzerInjectionPoint(6);
C4.builtins = C0;
FuzzerInjectionPoint(7);
this.WebAssembly.validate(v3, C4);