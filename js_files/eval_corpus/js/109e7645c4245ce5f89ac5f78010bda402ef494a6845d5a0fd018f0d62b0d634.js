
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v1 = -0.0;
FuzzerInjectionPoint(3);
    const v2 = [11,-46062,11,8402];
FuzzerInjectionPoint(4);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(5);
        v1++;
FuzzerInjectionPoint(6);
        v2[v3];
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f6(a7, a8) {
FuzzerInjectionPoint(10);
    const t9 = ({ get: f0 }).get;
FuzzerInjectionPoint(11);
    t9();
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