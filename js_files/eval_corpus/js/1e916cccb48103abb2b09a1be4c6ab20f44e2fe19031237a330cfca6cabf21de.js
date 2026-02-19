
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2, a3) {
FuzzerInjectionPoint(3);
        function F4() {
FuzzerInjectionPoint(4);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        return Math.tan(F4);
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f1(f1(f1, f0), f0);
FuzzerInjectionPoint(9);
    %OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(10);
    f1();
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);