
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = new BigUint64Array();
FuzzerInjectionPoint(5);
function f5(a6) {
FuzzerInjectionPoint(6);
    const v7 = {};
FuzzerInjectionPoint(7);
    v7.f = v7;
FuzzerInjectionPoint(8);
    v7[65536] = f0;
FuzzerInjectionPoint(9);
    v7.f = v7;
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f5();
FuzzerInjectionPoint(13);
f5.apply(v4, v4);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(15);
f5();
FuzzerInjectionPoint(16);