
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v5 = new ArrayBuffer(ArrayBuffer, ArrayBuffer);
FuzzerInjectionPoint(4);
Object.defineProperty(v5, "constructor", { enumerable: true, get: f0 });
FuzzerInjectionPoint(5);
v5.slice(f0);
FuzzerInjectionPoint(6);