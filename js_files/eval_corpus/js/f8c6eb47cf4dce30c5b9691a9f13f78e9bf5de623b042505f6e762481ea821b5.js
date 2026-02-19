
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2() {
FuzzerInjectionPoint(5);
    const v3 = /\P{gc=Decimal_Number}abc|def|ghixabc?/mvsy;
FuzzerInjectionPoint(6);
    const t5 = { __proto__: v3, d: v3 };
FuzzerInjectionPoint(7);
    t5.g = F0;
FuzzerInjectionPoint(8);
    return F0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v5 = f2();
FuzzerInjectionPoint(11);
v5.a = v5;
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);