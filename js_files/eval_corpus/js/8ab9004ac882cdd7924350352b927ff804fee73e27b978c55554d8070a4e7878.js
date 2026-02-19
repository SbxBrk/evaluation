
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    function f5(a6, a7, a8) {
FuzzerInjectionPoint(3);
        (typeof a7).small();
FuzzerInjectionPoint(4);
        return f5;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const t5 = f5(a3, f2, Array);
FuzzerInjectionPoint(7);
    const t6 = t5(f5, 1073741824);
FuzzerInjectionPoint(8);
    t6(Array, 8);
FuzzerInjectionPoint(9);
    return 1073741824;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
f2(8);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(14);
f2(Array);
FuzzerInjectionPoint(15);