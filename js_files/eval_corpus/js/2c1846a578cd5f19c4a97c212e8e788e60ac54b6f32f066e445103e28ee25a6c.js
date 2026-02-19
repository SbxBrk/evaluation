
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = a2.constructor;
FuzzerInjectionPoint(3);
    v5(a3);
FuzzerInjectionPoint(4);
    a3.prototype = 1000;
FuzzerInjectionPoint(5);
    return v5;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1(f1, f1);
FuzzerInjectionPoint(8);
f1(f1, f1);
FuzzerInjectionPoint(9);