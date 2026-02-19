
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4, a5, a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f7(a8, a9) {
FuzzerInjectionPoint(4);
        return Math.max(-890.0275344806414, a3);
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f7(a4, -890.0275344806414);
FuzzerInjectionPoint(7);
    %OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v13 = new F1();
FuzzerInjectionPoint(10);
const v14 = new F1(-890.0275344806414, v13, F1, -890.0275344806414);
FuzzerInjectionPoint(11);
const t10 = v14.constructor;
FuzzerInjectionPoint(12);
new t10(v14);
FuzzerInjectionPoint(13);
new F1();
FuzzerInjectionPoint(14);