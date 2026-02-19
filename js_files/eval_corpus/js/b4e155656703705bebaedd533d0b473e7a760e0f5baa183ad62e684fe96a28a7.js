
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v6 = ({}).constructor;
FuzzerInjectionPoint(3);
    v6.values(v6);
FuzzerInjectionPoint(4);
    v6.h = 10;
FuzzerInjectionPoint(5);
    return a2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1(f1, f1, f1);
FuzzerInjectionPoint(8);
f1(f1, f1, f1);
FuzzerInjectionPoint(9);