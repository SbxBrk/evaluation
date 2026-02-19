
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /(a\1)/i;
FuzzerInjectionPoint(2);
v1.length = 268435441n;
FuzzerInjectionPoint(3);
const v4 = new Float32Array(49);
FuzzerInjectionPoint(4);
class C5 {

}
FuzzerInjectionPoint(6);
C5.builtins = v1;
FuzzerInjectionPoint(7);
this.WebAssembly.validate(v4, C5);