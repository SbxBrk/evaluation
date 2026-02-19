
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Float32Array[2] = "boolean";
FuzzerInjectionPoint(2);
const v3 = new Float32Array(49);
FuzzerInjectionPoint(3);
class C4 {

}
FuzzerInjectionPoint(5);
C4.builtins = Float32Array;
FuzzerInjectionPoint(6);
this.WebAssembly.validate(v3, C4);