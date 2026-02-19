
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    return ({ [2.220446049250313e-16]: "fYthV", c: 2.220446049250313e-16 }).c;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v8 = f0(f0, f0, f0);
FuzzerInjectionPoint(5);
const v9 = f0(f0, v8, f0);
FuzzerInjectionPoint(6);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(7);
f0(v8, v8, v9);
FuzzerInjectionPoint(8);