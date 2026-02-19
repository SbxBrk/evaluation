
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(15);
FuzzerInjectionPoint(2);
const v3 = v2.join(15);
FuzzerInjectionPoint(3);
const v6 = new Float32Array(49);
FuzzerInjectionPoint(4);
class C7 {

}
FuzzerInjectionPoint(6);
C7.importedStringConstants = v3;
FuzzerInjectionPoint(7);
const v9 = this.WebAssembly;
FuzzerInjectionPoint(8);
C7[v3] = 15;
FuzzerInjectionPoint(9);
v9.validate(v6, C7);