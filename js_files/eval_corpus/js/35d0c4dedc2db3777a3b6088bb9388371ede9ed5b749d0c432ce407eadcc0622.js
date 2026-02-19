
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f3(a4) {
FuzzerInjectionPoint(3);
        /W/dsgi;
FuzzerInjectionPoint(4);
        a4.valueOf = 1438545294;
FuzzerInjectionPoint(5);
        return 1438545294;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    try { f3(BigInt64Array); } catch (e) {}
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
%PrepareFunctionForOptimization(f1);
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);