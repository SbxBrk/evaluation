
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = /(ab)\1/dv;
FuzzerInjectionPoint(3);
    const v7 = new Uint16Array(1622);
FuzzerInjectionPoint(4);
    v7[512];
FuzzerInjectionPoint(5);
    let v11;
FuzzerInjectionPoint(6);
    try { v11 = new undefined(v4, undefined, 1622, ...undefined); } catch (e) {}
FuzzerInjectionPoint(7);
    const t6 = 3650;
FuzzerInjectionPoint(8);
    t6.toString = v11;
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);