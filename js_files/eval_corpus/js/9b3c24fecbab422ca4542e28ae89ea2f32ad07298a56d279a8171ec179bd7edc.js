
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = {};
FuzzerInjectionPoint(3);
    let v3;
FuzzerInjectionPoint(4);
    try { v3 = v2(v2, v2); } catch (e) {}
FuzzerInjectionPoint(5);
    return v3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Math.constructor = f1;
FuzzerInjectionPoint(8);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(9);
    const t8 = Math.constructor;
FuzzerInjectionPoint(10);
    const v9 = new t8();
FuzzerInjectionPoint(11);
    return v9;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f4(Math, f4(f4, f1, Math), f1);
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(15);
f4();
FuzzerInjectionPoint(16);