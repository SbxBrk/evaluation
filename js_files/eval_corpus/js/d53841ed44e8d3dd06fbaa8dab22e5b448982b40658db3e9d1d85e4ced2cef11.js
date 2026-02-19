
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    for (let i4 = 0, i5 = 10; i4 < i5; i4--, i5--) {
FuzzerInjectionPoint(3);
        i5--;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    return a1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v14 = f0();
FuzzerInjectionPoint(8);
f0(f0);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
f0(v14);
FuzzerInjectionPoint(11);