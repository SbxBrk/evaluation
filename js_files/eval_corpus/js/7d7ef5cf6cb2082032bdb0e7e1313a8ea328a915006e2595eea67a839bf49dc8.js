
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    "XO6sc" <= WeakMap.toString("XO6sc", f2)[2];
FuzzerInjectionPoint(3);
    return f2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f2();
FuzzerInjectionPoint(6);
const v7 = f2();
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(v7);
FuzzerInjectionPoint(8);
v7();
FuzzerInjectionPoint(9);