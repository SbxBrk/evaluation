
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = [1429948797,-12965583,-1765297828,-1105113881,127];
FuzzerInjectionPoint(4);
const v2 = [-256,1166923293,-16,12761,-9840,1073741824];
FuzzerInjectionPoint(5);
function f3(a4, a5) {
FuzzerInjectionPoint(6);
    const v6 = { b: C0, __proto__: a5 };
FuzzerInjectionPoint(7);
    return f3;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f3(v2, v1);
FuzzerInjectionPoint(10);
function f8() {
FuzzerInjectionPoint(11);
    const v9 = ~f3;
FuzzerInjectionPoint(12);
    const t11 = v1.push(v9);
FuzzerInjectionPoint(13);
    t11[3056053511] &= v9;
FuzzerInjectionPoint(14);
    return Symbol.toPrimitive;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f8();
FuzzerInjectionPoint(17);
f8();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(19);
f8();