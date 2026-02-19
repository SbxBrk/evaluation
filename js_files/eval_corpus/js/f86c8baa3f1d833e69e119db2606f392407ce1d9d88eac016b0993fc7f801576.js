
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(3);
        const v7 = v6 * 3;
FuzzerInjectionPoint(4);
        v7 * v7;
FuzzerInjectionPoint(5);
        const v9 = v7 * 5;
FuzzerInjectionPoint(6);
        try { v9(); } catch (e) {}
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(9);
    return 3;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);