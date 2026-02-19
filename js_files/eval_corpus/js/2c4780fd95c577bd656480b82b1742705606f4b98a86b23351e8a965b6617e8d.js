
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    BigInt(-1.0);
FuzzerInjectionPoint(3);
    return f0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v4 = f0();
FuzzerInjectionPoint(6);
v4();
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(8);
v4();
FuzzerInjectionPoint(9);