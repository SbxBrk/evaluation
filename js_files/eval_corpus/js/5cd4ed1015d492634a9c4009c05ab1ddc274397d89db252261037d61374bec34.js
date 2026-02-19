
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    Array(239).includes(239, a1);
FuzzerInjectionPoint(3);
    return Array;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v6 = f0();
FuzzerInjectionPoint(6);
f0();
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(8);
f0(v6);
FuzzerInjectionPoint(9);