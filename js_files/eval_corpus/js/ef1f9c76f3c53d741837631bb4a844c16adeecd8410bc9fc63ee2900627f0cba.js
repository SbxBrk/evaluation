
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return 3147;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Uint8Array.toString = f1;
FuzzerInjectionPoint(5);
const t4 = constructor(constructor, constructor, 3147, f1, 3147).Intl.NumberFormat;
FuzzerInjectionPoint(6);
t4().formatToParts(Uint8Array);
FuzzerInjectionPoint(7);