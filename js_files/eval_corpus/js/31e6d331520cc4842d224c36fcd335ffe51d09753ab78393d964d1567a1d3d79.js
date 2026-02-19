
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    function f6(a7) {
FuzzerInjectionPoint(3);
        function* f8(a9, a10, a11, a12) {
FuzzerInjectionPoint(4);
            return a3;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        f8(f8, f8, f8, f6, f6, 9.682516376038809, f6, -4294967297);
FuzzerInjectionPoint(7);
        return a5;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f6(a4);
FuzzerInjectionPoint(10);
    return -4294967297;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f2(-4294967297, f2(), -4294967297);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);