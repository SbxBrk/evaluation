
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    function f5(a6, a7) {
FuzzerInjectionPoint(3);
        return 2;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v9 = new Promise(f5);
FuzzerInjectionPoint(6);
    return v9.catch(v9, 2, v9);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v11 = f1(2, 2, f1);
FuzzerInjectionPoint(9);
f1(v11, 2, 2);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(11);
f1(2, f1, v11);
FuzzerInjectionPoint(12);