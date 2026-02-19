
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    function f5(a6) {
FuzzerInjectionPoint(3);
        for (const v7 in "function") {
FuzzerInjectionPoint(4);
            const v8 = Math.asinh(v7);
FuzzerInjectionPoint(5);
            v8 <= v8;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        return a6;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const t8 = f5(f5);
FuzzerInjectionPoint(10);
    t8();
FuzzerInjectionPoint(11);
    %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(12);
    return a3;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v12 = f1(f1, f1);
FuzzerInjectionPoint(15);
f1(v12, v12);
FuzzerInjectionPoint(16);