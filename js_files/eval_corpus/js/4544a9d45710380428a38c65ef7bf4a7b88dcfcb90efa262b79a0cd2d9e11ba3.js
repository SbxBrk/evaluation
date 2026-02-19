
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    function f5(a6, a7, a8) {
FuzzerInjectionPoint(3);
        const v10 = Math.min(-1182455184, a7);
FuzzerInjectionPoint(4);
        v10 & v10;
FuzzerInjectionPoint(5);
        eval(v10);
FuzzerInjectionPoint(6);
        return a3;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return f5();
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v15 = f1();
FuzzerInjectionPoint(11);
f1(f1, v15, v15);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);