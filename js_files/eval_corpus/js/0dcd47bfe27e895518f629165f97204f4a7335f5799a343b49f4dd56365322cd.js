
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let i5 = 0; i5 < 1; i5++) {
FuzzerInjectionPoint(3);
        try { a2(i5, i5, i5, i5, ...a3); } catch (e) {}
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    return a2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f0(f0(f0, f0, f0), f0, f0);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);