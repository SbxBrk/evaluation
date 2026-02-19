
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v5 = constructor().print();
FuzzerInjectionPoint(3);
    v5 ?? v5;
FuzzerInjectionPoint(4);
    for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(5);
        const v9 = "NEGATIVE_INFINITY" + v7;
FuzzerInjectionPoint(6);
        const v10 = v9 == v9;
FuzzerInjectionPoint(7);
        v10 || v10;
FuzzerInjectionPoint(8);
        constructor[v9] = v7;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return v5;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0(f0, f0);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);