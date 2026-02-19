
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-865879.4747004735];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    v0.__proto__.pop();
FuzzerInjectionPoint(4);
    return v0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v4 = f1();
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(9);
v4[f1] = {};
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);