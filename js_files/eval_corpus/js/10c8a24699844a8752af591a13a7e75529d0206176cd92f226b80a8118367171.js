
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    return f1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = constructor(constructor, constructor, constructor, constructor, constructor);
FuzzerInjectionPoint(5);
v3.constructor = f1;
FuzzerInjectionPoint(6);
const t5 = v3.Intl.NumberFormat;
FuzzerInjectionPoint(7);
t5().formatToParts(constructor);
FuzzerInjectionPoint(8);