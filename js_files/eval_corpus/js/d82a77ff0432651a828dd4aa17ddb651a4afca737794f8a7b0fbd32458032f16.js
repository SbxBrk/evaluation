
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const t1 = "flags";
FuzzerInjectionPoint(3);
    t1[249] *= a4;
FuzzerInjectionPoint(4);
    return f1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v5 = f1(f1, f1, "flags");
FuzzerInjectionPoint(7);
f1("flags", f1, f1);
FuzzerInjectionPoint(8);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(9);
f1("flags", f1, v5);
FuzzerInjectionPoint(10);