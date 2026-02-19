
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
        Math.expm1(a4);
FuzzerInjectionPoint(4);
        Math.log10(Math);
FuzzerInjectionPoint(5);
        function f9(a10, a11, a12) {
FuzzerInjectionPoint(6);
            return a10.caller;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        f9(f9);
FuzzerInjectionPoint(9);
        return f2;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f2(f0, f2(), f0);
FuzzerInjectionPoint(12);
    %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(13);
    f2(1000000.0, f2);
FuzzerInjectionPoint(14);
    return f2;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);