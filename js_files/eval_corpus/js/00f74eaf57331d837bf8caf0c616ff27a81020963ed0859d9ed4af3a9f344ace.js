
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
        "p" + a6;
FuzzerInjectionPoint(4);
        return a7;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f4(a2, f0);
FuzzerInjectionPoint(7);
    f4();
FuzzerInjectionPoint(8);
    return a1;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v12 = f0(f0, f0, f0);
FuzzerInjectionPoint(11);
const v13 = f0(v12, v12, f0);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0(v13, f0, v13);
FuzzerInjectionPoint(14);