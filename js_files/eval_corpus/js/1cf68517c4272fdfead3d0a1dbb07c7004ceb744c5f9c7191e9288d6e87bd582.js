
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.2250738585072014e-308,3.844605235886072e+307,682638.9120332948];
FuzzerInjectionPoint(2);
function f5() {
FuzzerInjectionPoint(3);
    new Uint8Array(2, 49, Uint8Array, Uint8Array, 16, ...v0);
FuzzerInjectionPoint(4);
    return Uint8Array;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f7() {
FuzzerInjectionPoint(7);
    const v8 = [3.304732527738121,0.4877264063496559,1000000.0,4.823372383858803,606234.7872324677,-2.0,0.7859162287329075,NaN];
FuzzerInjectionPoint(8);
    Object.defineProperty(v8, "toString", { configurable: true, enumerable: true, value: f5 });
FuzzerInjectionPoint(9);
    try { v8.toString(); } catch (e) {}
FuzzerInjectionPoint(10);
    return 16;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f7();
FuzzerInjectionPoint(13);
f7();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(15);
f7();
FuzzerInjectionPoint(16);