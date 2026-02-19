
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v4 = BigInt(256);
FuzzerInjectionPoint(3);
    return ~v4 % v4;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f1(256);
FuzzerInjectionPoint(6);
f1(f1);
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);