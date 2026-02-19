
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(Uint8ClampedArray);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    return Uint8ClampedArray;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Object.defineProperty(v2, 109, { configurable: true, get: f3 });
FuzzerInjectionPoint(6);
v2.indexOf();
FuzzerInjectionPoint(7);