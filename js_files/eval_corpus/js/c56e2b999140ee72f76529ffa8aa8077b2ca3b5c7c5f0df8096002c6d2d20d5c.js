
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let i6 = 15, i7 = 0; i7--, i7 % i7;) {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    return 15;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v14 = f0(f0, f0, f0);
FuzzerInjectionPoint(7);
const v15 = f0();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(9);
f0(v14, v15, f0);
FuzzerInjectionPoint(10);