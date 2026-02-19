
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1290897968,-17778,-65537,1,-268435456,64];
FuzzerInjectionPoint(2);
const v3 = new Float32Array(49);
FuzzerInjectionPoint(3);
class C4 {

}
FuzzerInjectionPoint(5);
C4.builtins = v0;
FuzzerInjectionPoint(6);
this.WebAssembly.validate(v3, C4);