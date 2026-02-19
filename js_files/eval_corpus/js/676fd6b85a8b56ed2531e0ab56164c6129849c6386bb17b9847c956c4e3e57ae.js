
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = { a: "a" };
FuzzerInjectionPoint(3);
    const v3 = v2.a;
FuzzerInjectionPoint(4);
    v3 != v3;
FuzzerInjectionPoint(5);
    return v2.a;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f6(a7, a8) {
FuzzerInjectionPoint(8);
    const v9 = {};
FuzzerInjectionPoint(9);
    v9.constructor = f1;
FuzzerInjectionPoint(10);
    const t9 = v9.constructor;
FuzzerInjectionPoint(11);
    const v11 = new t9();
FuzzerInjectionPoint(12);
    return v11;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v12 = f6(f6, f1);
FuzzerInjectionPoint(15);
f6();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(17);
f6(v12, v12);
FuzzerInjectionPoint(18);