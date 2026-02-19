
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    for (let i4 = 11, i5 = 10; i4--, i4 <= i5; i4++, i5--) {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    return a1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v14 = f0(f0);
FuzzerInjectionPoint(7);
f0(f0);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(9);
f0(v14);
FuzzerInjectionPoint(10);