
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v3 = [0.47449828759740453];
FuzzerInjectionPoint(3);
    function f4(a5, a6) {
FuzzerInjectionPoint(4);
        const v7 = { __proto__: v3 };
FuzzerInjectionPoint(5);
        eval();
FuzzerInjectionPoint(6);
        return a6;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f4();
FuzzerInjectionPoint(9);
    const v11 = f4();
FuzzerInjectionPoint(10);
    %OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(11);
    f4(v3, v11);
FuzzerInjectionPoint(12);
    return f4;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0(f0, f0);
FuzzerInjectionPoint(15);