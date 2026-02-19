
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
function f1(a2, a3, a4, a5) {
FuzzerInjectionPoint(3);
    return a4[128];
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f1(v0, f1, v0);
FuzzerInjectionPoint(6);
const v8 = [-865879.4747004735];
FuzzerInjectionPoint(7);
function f9() {
FuzzerInjectionPoint(8);
    const v11 = v8.__proto__.toReversed();
FuzzerInjectionPoint(9);
    v11.forEach(f1);
FuzzerInjectionPoint(10);
    return v11;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f9();
FuzzerInjectionPoint(13);
f9();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f9);
FuzzerInjectionPoint(15);
f9();
FuzzerInjectionPoint(16);