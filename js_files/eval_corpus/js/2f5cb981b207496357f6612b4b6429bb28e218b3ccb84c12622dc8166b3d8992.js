
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int16Array(5);
FuzzerInjectionPoint(2);
const v5 = new Int16Array(89);
FuzzerInjectionPoint(3);
function f6() {
FuzzerInjectionPoint(4);
    v3[v5[0.0]];
FuzzerInjectionPoint(5);
    return f6;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v9 = f6();
FuzzerInjectionPoint(8);
f6();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(v9);
FuzzerInjectionPoint(10);
v9();
FuzzerInjectionPoint(11);