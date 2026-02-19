
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    return a1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const t3 = constructor(constructor).Intl.DateTimeFormat;
FuzzerInjectionPoint(5);
const t4 = t3();
FuzzerInjectionPoint(6);
t4.constructor = f0;
FuzzerInjectionPoint(7);