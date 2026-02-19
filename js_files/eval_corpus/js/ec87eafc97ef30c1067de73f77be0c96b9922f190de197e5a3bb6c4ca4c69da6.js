
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Float32Array(49);
FuzzerInjectionPoint(2);
class C4 {

}
FuzzerInjectionPoint(4);
Object.defineProperty(C4, "importedStringConstants", { writable: true, value: Uint8Array });
FuzzerInjectionPoint(5);
this.WebAssembly.validate(v3, C4);