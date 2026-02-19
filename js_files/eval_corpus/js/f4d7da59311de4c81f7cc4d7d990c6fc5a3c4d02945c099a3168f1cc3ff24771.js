
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
        return typeof f4 === "symbol";
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    f4();
FuzzerInjectionPoint(6);
    %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(7);
    return f0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v12 = f0();
FuzzerInjectionPoint(10);
f0(f0(f0, f0, v12), v12, f0);
FuzzerInjectionPoint(11);