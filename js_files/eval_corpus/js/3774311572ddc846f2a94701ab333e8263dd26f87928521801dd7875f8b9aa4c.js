
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1;
FuzzerInjectionPoint(2);
try {
FuzzerInjectionPoint(3);
const t0 = -1700331267;
FuzzerInjectionPoint(4);
v1 = t0(-1700331267, -1700331267, -1700331267);
FuzzerInjectionPoint(5);
} catch (e) {}
FuzzerInjectionPoint(6);
function f2(a3, a4) {
FuzzerInjectionPoint(7);
    const v6 = eval();
FuzzerInjectionPoint(8);
    try { v1.reduce(-1700331267, f2); } catch (e) {}
FuzzerInjectionPoint(9);
    return v6;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(14);
f2(-1700331267, -1700331267);
FuzzerInjectionPoint(15);