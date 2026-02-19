
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    class C5 {

    }
FuzzerInjectionPoint(4);
    (751311.8998981921).toLocaleString(f1, !(+C5));
FuzzerInjectionPoint(5);
    return f1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v9 = f1();
FuzzerInjectionPoint(8);
const v10 = f1();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(10);
f1(v10, f1, v9);