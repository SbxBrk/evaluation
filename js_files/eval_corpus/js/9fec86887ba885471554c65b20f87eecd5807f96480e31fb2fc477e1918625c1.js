
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -15n;
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    v0 ||= undefined;
FuzzerInjectionPoint(4);
    return undefined;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f1(f1, v0, f1(v0, f1, v0));
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);