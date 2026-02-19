
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    return a1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
constructor.valueOf = f0;
FuzzerInjectionPoint(5);
const t4 = constructor().Intl.NumberFormat;
FuzzerInjectionPoint(6);
t4().formatToParts(constructor);
FuzzerInjectionPoint(7);