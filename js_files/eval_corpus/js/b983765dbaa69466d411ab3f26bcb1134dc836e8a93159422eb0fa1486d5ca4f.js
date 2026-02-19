
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let i6 = 0, i7 = 10; i6--, (i7 % i6) / i6;) {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    return f0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v15 = f0(f0, f0, f0);
FuzzerInjectionPoint(7);
const v16 = f0(v15, v15, v15);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(9);
f0(v16, v16, f0);
FuzzerInjectionPoint(10);