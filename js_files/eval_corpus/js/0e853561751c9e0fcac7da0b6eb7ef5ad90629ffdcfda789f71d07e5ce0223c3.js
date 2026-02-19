
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    -623795970 === (WeakMap === "function");
FuzzerInjectionPoint(3);
    return a2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f1();
FuzzerInjectionPoint(6);
const v8 = f1(-623795970);
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(8);
f1(v8);
FuzzerInjectionPoint(9);