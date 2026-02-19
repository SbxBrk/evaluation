
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Float64Array();
FuzzerInjectionPoint(2);
const v2 = v1.join(Float64Array);
FuzzerInjectionPoint(3);
const v5 = new Float32Array(49);
FuzzerInjectionPoint(4);
class C6 {

}
FuzzerInjectionPoint(6);
C6.importedStringConstants = v2;
FuzzerInjectionPoint(7);
this.WebAssembly.validate(v5, C6);