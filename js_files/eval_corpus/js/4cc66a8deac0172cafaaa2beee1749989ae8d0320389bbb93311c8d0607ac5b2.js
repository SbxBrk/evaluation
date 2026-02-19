
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.2250738585072014e-308,3.844605235886072e+307,682638.9120332948];
FuzzerInjectionPoint(2);
function f5() {
FuzzerInjectionPoint(3);
    new Uint8Array(2, 49, Uint8Array, Uint8Array, 16, ...v0);
FuzzerInjectionPoint(4);
    function f7() {
FuzzerInjectionPoint(5);
        return f7;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v9 = Symbol.toPrimitive;
FuzzerInjectionPoint(8);
    const v11 = {

        [v9]() {
FuzzerInjectionPoint(10);
            v9.toString = f7;
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    return v9;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
function f12() {
FuzzerInjectionPoint(16);
    const v13 = [3.304732527738121,0.4877264063496559,1000000.0,4.823372383858803,606234.7872324677,-2.0,0.7859162287329075,NaN];
FuzzerInjectionPoint(17);
    Object.defineProperty(v13, "toString", { configurable: true, enumerable: true, value: f5 });
FuzzerInjectionPoint(18);
    v13.toString();
FuzzerInjectionPoint(19);
    return 49;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f12();
FuzzerInjectionPoint(22);
f12();
FuzzerInjectionPoint(23);
%OptimizeMaglevOnNextCall(f12);
FuzzerInjectionPoint(24);
f12();