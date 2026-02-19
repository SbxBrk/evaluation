
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5) {
FuzzerInjectionPoint(3);
        return ("flags").substring(a5);
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(6);
    return f4();
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v9 = f0();
FuzzerInjectionPoint(9);
const v10 = f0();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
f0(v10, v9, v9);
FuzzerInjectionPoint(12);