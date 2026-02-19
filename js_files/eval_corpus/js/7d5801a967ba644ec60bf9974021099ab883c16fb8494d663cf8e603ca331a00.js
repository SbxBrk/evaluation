
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return a1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(5);
    do {
FuzzerInjectionPoint(6);
        let v7;
FuzzerInjectionPoint(7);
        try { v7 = a5(); } catch (e) {}
FuzzerInjectionPoint(8);
        v7 ?? v7;
FuzzerInjectionPoint(9);
    } while (a6)
FuzzerInjectionPoint(10);
    return a4;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f3(f0, f3);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(14);
f3();
FuzzerInjectionPoint(15);