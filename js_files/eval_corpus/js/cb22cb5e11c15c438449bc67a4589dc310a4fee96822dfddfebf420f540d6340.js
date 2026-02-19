
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-579328.7020899431,-3.0];
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    return Uint32Array;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Object.defineProperty(v1, 136, { configurable: true, enumerable: true, get: f2, set: f2 });
FuzzerInjectionPoint(6);
const v4 = new Uint32Array(v1);
FuzzerInjectionPoint(7);
v4.toSorted();
FuzzerInjectionPoint(8);