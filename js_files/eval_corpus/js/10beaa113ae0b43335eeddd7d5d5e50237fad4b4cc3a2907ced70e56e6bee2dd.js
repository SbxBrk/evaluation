
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.2250738585072014e-308,3.844605235886072e+307,682638.9120332948];
FuzzerInjectionPoint(2);
function f5() {
FuzzerInjectionPoint(3);
    const v6 = new Uint8Array(2, 49, Uint8Array, Uint8Array, 16, ...v0);
FuzzerInjectionPoint(4);
    function f7() {
FuzzerInjectionPoint(5);
        return f7;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return v6;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f8() {
FuzzerInjectionPoint(10);
    const v9 = [3.304732527738121,0.4877264063496559,1000000.0,4.823372383858803,606234.7872324677,-2.0,0.7859162287329075,NaN];
FuzzerInjectionPoint(11);
    Object.defineProperty(v9, "toString", { configurable: true, enumerable: true, value: f5 });
FuzzerInjectionPoint(12);
    v9.toString();
FuzzerInjectionPoint(13);
    return v0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f8();
FuzzerInjectionPoint(16);
f8();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(18);
f8();
FuzzerInjectionPoint(19);