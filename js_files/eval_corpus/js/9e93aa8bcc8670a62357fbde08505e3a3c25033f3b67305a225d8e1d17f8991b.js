
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v1 = -0.0;
FuzzerInjectionPoint(3);
    const v2 = [11,-46062,11,8402];
FuzzerInjectionPoint(4);
    const v3 = v1++;
FuzzerInjectionPoint(5);
    v2[v3 + v3];
FuzzerInjectionPoint(6);
    return v2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f6(a7, a8) {
FuzzerInjectionPoint(9);
    const t8 = ({ get: f0 }).get;
FuzzerInjectionPoint(10);
    t8();
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f6();
FuzzerInjectionPoint(14);
f6();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);