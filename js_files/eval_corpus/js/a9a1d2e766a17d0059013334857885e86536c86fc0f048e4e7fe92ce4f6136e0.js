
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
        function f9(a10, a11, a12) {
FuzzerInjectionPoint(4);
            return (typeof a11).small();
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        f9(f9, "NEGATIVE_INFINITY");
FuzzerInjectionPoint(7);
        f9(a3, a2, f9);
FuzzerInjectionPoint(8);
        return a6;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f4.call();
FuzzerInjectionPoint(11);
    f4();
FuzzerInjectionPoint(12);
    return a2;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v19 = f0(f0, f0, f0);
FuzzerInjectionPoint(15);
f0(v19, f0, f0);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(17);
f0(f0, f0, v19);
FuzzerInjectionPoint(18);