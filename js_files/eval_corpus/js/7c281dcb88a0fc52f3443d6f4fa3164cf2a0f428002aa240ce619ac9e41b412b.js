
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    const v6 = Math.constructor;
FuzzerInjectionPoint(3);
    const v7 = v6("flags");
FuzzerInjectionPoint(4);
    v7.substring(v7, "flags");
FuzzerInjectionPoint(5);
    v7.includes(v7, v6, a5);
FuzzerInjectionPoint(6);
    return Math;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2(f2, Math, Math);
FuzzerInjectionPoint(9);
f2(Math, f2, Math);
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(11);
f2("flags", f2, "flags");
FuzzerInjectionPoint(12);