
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(3);
        const v5 = v3 ? v3 : 901183.0124282748;
FuzzerInjectionPoint(4);
        v5 >> v5;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return f0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);
f0(f0, f0);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);