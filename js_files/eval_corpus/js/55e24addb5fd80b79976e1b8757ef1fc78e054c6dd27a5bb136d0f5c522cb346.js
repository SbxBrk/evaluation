
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(49);
FuzzerInjectionPoint(2);
class C3 {

}
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    f4();
FuzzerInjectionPoint(6);
    return Float32Array;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
Object.defineProperty(C3, "builtins", { enumerable: true, get: f4 });
FuzzerInjectionPoint(9);
this.WebAssembly.validate(v2, C3);