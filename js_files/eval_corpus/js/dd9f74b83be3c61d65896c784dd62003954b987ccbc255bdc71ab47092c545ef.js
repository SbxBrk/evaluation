
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
        function f8(a9, a10, a11) {
FuzzerInjectionPoint(4);
            a9.caller;
FuzzerInjectionPoint(5);
            return f8;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        f8(f8);
FuzzerInjectionPoint(8);
        return f0;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f4();
FuzzerInjectionPoint(11);
    return f4;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v15 = f0(f0, f0, f0);
FuzzerInjectionPoint(14);
const v16 = f0();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
f0(v16, v15, f0);
FuzzerInjectionPoint(17);