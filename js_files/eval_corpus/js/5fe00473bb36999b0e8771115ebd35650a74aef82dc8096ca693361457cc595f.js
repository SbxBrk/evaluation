
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    for (let i4 = 0; i4 != 4; i4++) {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    return a1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v10 = f0();
FuzzerInjectionPoint(7);
const v11 = f0(v10, v10);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(9);
f0(v11, v10);
FuzzerInjectionPoint(10);