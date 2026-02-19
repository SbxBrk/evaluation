
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = new Uint32Array();
FuzzerInjectionPoint(5);
Object.defineProperty(v4, v4, { get: f0 });
FuzzerInjectionPoint(6);