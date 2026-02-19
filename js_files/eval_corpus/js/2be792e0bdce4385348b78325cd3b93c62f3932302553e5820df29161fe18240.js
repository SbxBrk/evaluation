
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    const t1 = Math.constructor;
FuzzerInjectionPoint(3);
    return t1("flags").includes();
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v9 = f2(f2, f2, "flags");
FuzzerInjectionPoint(6);
f2(v9, "flags", v9);
FuzzerInjectionPoint(7);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(8);
f2();
FuzzerInjectionPoint(9);