
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        const v2 = [];
FuzzerInjectionPoint(4);
        return { arguments: v2 };
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    %OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(7);
    f1();
FuzzerInjectionPoint(8);
    return f1;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);