
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2) {
FuzzerInjectionPoint(3);
        function f3() {
FuzzerInjectionPoint(4);
            return f3;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        f3.apply(a2, f0);
FuzzerInjectionPoint(7);
        return f3;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return f1();
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);