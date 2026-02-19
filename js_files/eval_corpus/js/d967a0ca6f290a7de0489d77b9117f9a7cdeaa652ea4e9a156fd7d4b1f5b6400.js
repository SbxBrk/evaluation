
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(49);
FuzzerInjectionPoint(2);
class C3 {

}
FuzzerInjectionPoint(4);
const v5 = this.WebAssembly;
FuzzerInjectionPoint(5);
function f6() {
FuzzerInjectionPoint(6);
    Math(Math, v5, v5);
FuzzerInjectionPoint(7);
    return v2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(C3, "importedStringConstants", { enumerable: true, get: f6 });
FuzzerInjectionPoint(10);
v5.validate(v2, C3);