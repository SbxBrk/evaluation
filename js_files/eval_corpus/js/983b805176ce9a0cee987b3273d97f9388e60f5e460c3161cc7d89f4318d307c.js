
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-285551.8612997327,-1.7976931348623157e+308];
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    const v5 = new Int16Array(7);
FuzzerInjectionPoint(4);
    e = v5[6];
FuzzerInjectionPoint(5);
    v0[4294967296] ??= -3;
FuzzerInjectionPoint(6);
    return -3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f3();
FuzzerInjectionPoint(9);
f3();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(11);
f3();
FuzzerInjectionPoint(12);