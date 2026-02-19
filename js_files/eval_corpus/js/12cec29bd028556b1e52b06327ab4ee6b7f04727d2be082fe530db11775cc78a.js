
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = new Uint8ClampedArray(Uint8ClampedArray, f0, Uint8ClampedArray);
FuzzerInjectionPoint(5);
Date.parse(v2.findLastIndex(f0));
FuzzerInjectionPoint(6);