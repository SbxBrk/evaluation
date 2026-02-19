
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
C1.importedStringConstants = "4294967295";
FuzzerInjectionPoint(4);
const v4 = new Float32Array(91);
FuzzerInjectionPoint(5);
this.WebAssembly.validate(v4, C1);