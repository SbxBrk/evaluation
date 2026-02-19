
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.868186554910894,3.0,402547.4593410061,1.0,-Infinity,-3.0,-213.43555854881902];
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    a3.d = f2;
FuzzerInjectionPoint(4);
    const v7 = new Array();
FuzzerInjectionPoint(5);
    v7[104] = v7;
FuzzerInjectionPoint(6);
    try { v7.findIndex(f2); } catch (e) {}
FuzzerInjectionPoint(7);
    v7[103] = v0;
FuzzerInjectionPoint(8);
    return a4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v9 = f2(f2, Int8Array);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(12);
f2(v9);
FuzzerInjectionPoint(13);