
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(5);
    do {
FuzzerInjectionPoint(6);
        for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        try { a5(); } catch (e) {}
FuzzerInjectionPoint(9);
    } while (a6)
FuzzerInjectionPoint(10);
    const v10 = Array();
FuzzerInjectionPoint(11);
    v10.sort();
FuzzerInjectionPoint(12);
    v10.find(f3);
FuzzerInjectionPoint(13);
    return f0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f3(f0, f3);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(17);
f3();
FuzzerInjectionPoint(18);