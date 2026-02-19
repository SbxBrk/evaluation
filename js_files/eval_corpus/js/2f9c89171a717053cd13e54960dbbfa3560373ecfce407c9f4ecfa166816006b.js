
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function* f4(a5, a6, a7, a8) {
FuzzerInjectionPoint(3);
        const v9 = [268435439,-7760607,1000];
FuzzerInjectionPoint(4);
        return f0(a2, ...v9, ...v9, ...v9);
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(7);
    f4(f0, f4, f0, a3);
FuzzerInjectionPoint(8);
    return f0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const t9 = f0(f0, f0, f0);
FuzzerInjectionPoint(11);
t9();
FuzzerInjectionPoint(12);