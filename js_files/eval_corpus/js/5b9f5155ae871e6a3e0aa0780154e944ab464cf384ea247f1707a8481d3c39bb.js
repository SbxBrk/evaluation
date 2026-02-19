
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        Math.log10(Math.abs(256));
FuzzerInjectionPoint(4);
        function f8(a9) {
FuzzerInjectionPoint(5);
            return f8;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        Math.abs(-5.918996314904348);
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    %OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(10);
    f2();
FuzzerInjectionPoint(11);
    return a1;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);