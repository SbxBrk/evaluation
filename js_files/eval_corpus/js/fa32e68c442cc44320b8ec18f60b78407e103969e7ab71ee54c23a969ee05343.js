
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(3);
        const v8 = (v6 * 3) * 5;
FuzzerInjectionPoint(4);
        try { v8(); } catch (e) {}
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(7);
    return 5;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f2(5, f2, 5);
FuzzerInjectionPoint(10);
const v11 = f2();
FuzzerInjectionPoint(11);
f2(v11, f2, v11);
FuzzerInjectionPoint(12);