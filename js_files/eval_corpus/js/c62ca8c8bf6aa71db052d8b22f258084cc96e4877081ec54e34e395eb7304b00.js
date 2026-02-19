
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2, a3) {
FuzzerInjectionPoint(3);
        return a2;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    for (const v4 in f1) {
FuzzerInjectionPoint(6);
        /(x)(x)(x)\1*/msgi;
FuzzerInjectionPoint(7);
        function f6(a7, a8, a9) {
FuzzerInjectionPoint(8);
            return a9;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
    }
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