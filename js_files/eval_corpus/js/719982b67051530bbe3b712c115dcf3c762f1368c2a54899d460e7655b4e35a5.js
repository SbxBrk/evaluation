
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function* f4(a5, a6, a7, a8) {
FuzzerInjectionPoint(3);
        const c = a2;
FuzzerInjectionPoint(4);
        function f10() {
FuzzerInjectionPoint(5);
            return c;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        return a6;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f4(a2, f0, f0, a1);
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v12 = f0();
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0(v12, f0, f0);
FuzzerInjectionPoint(16);