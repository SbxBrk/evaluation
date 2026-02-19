
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        f1 === null ? f1 : null;
FuzzerInjectionPoint(4);
        const v5 = [2.220446049250313e-16,-1.0];
FuzzerInjectionPoint(5);
        function f6(a7, a8, a9) {
FuzzerInjectionPoint(6);
            v5.map(f6, a8);
FuzzerInjectionPoint(7);
            return f0;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
    }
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
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);