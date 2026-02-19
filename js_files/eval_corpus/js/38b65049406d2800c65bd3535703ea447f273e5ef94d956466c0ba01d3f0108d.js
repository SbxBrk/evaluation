
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1429948797,-12965583,-1765297828,-1105113881,127];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    return v0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f4() {
FuzzerInjectionPoint(6);
    const v5 = ~f1;
FuzzerInjectionPoint(7);
    const t6 = v0.push(v5);
FuzzerInjectionPoint(8);
    t6[3056053511] &= v5;
FuzzerInjectionPoint(9);
    return f1;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f4();
FuzzerInjectionPoint(12);
f4();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(14);
f4();
FuzzerInjectionPoint(15);