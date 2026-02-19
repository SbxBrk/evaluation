
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ("W").normalize();
FuzzerInjectionPoint(2);
function f2(a3, a4, a5, a6) {
FuzzerInjectionPoint(3);
    return v1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const t4 = ("function").matchAll();
FuzzerInjectionPoint(6);
t4.toString = f2;
FuzzerInjectionPoint(7);