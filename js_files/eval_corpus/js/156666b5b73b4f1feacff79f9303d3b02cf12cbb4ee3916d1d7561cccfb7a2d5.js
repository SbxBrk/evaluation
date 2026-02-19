
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    eval();
FuzzerInjectionPoint(3);
    function f3() {
FuzzerInjectionPoint(4);
        function f4(a5) {
FuzzerInjectionPoint(5);
            typeof WeakMap;
FuzzerInjectionPoint(6);
            return eval;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        return f4();
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f3();
FuzzerInjectionPoint(11);
    f3();
FuzzerInjectionPoint(12);
    %OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(13);
    return f3();
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);