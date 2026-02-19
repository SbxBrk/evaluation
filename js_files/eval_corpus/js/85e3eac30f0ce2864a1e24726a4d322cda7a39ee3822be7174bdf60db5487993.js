
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    let v4 = 2.220446049250313e-16;
FuzzerInjectionPoint(3);
    ++v4 % -9521;
FuzzerInjectionPoint(4);
    return f0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v7 = f0(f0, f0);
FuzzerInjectionPoint(7);
const v8 = f0(v7, v7);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(9);
f0(v8, v7);
FuzzerInjectionPoint(10);