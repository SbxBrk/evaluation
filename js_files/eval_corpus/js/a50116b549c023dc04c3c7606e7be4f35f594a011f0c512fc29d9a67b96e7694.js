
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    function f5(a6, a7, a8) {
FuzzerInjectionPoint(3);
        const v10 = Math.max(2147483648, a7);
FuzzerInjectionPoint(4);
        v10 & v10;
FuzzerInjectionPoint(5);
        return eval(a6);
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return f5();
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
const v16 = f1();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(12);
f1(v16, v16, 2147483648);
FuzzerInjectionPoint(13);