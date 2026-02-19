
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = ("object").valueOf(a2, "object", "object");
FuzzerInjectionPoint(3);
    function f5() {
FuzzerInjectionPoint(4);
        typeof v4;
FuzzerInjectionPoint(5);
        eval();
FuzzerInjectionPoint(6);
        return eval;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f5();
FuzzerInjectionPoint(9);
    %OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(10);
    return a1;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v11 = f0(f0, f0(f0, f0));
FuzzerInjectionPoint(13);
f0(v11, v11);
FuzzerInjectionPoint(14);