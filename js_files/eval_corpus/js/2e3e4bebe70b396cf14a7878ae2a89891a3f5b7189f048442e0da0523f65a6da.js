
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(3);
    ArrayBuffer["isView"](ArrayBuffer, ..."n");
FuzzerInjectionPoint(4);
    return f1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v5 = f1();
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);
v5();
FuzzerInjectionPoint(9);