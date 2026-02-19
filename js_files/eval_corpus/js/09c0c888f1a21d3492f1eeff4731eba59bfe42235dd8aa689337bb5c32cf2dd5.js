
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    try { BigInt64Array.apply(); } catch (e) {}
FuzzerInjectionPoint(3);
    const v4 = /W/dsgi;
FuzzerInjectionPoint(4);
    v4.b = v4;
FuzzerInjectionPoint(5);
    BigInt64Array.valueOf = 1438545294;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);
%PrepareFunctionForOptimization(f1);
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);