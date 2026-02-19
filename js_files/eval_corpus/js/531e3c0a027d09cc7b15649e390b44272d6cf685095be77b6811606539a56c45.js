
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array();
FuzzerInjectionPoint(2);
const v4 = new Int16Array(89);
FuzzerInjectionPoint(3);
function f5() {
FuzzerInjectionPoint(4);
    v2[v4[0.0]];
FuzzerInjectionPoint(5);
    return f5;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v8 = f5();
FuzzerInjectionPoint(8);
f5();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(v8);
FuzzerInjectionPoint(10);
v8();
FuzzerInjectionPoint(11);