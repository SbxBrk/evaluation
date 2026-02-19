
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    const v6 = Math.constructor;
FuzzerInjectionPoint(3);
    const v7 = v6("flags");
FuzzerInjectionPoint(4);
    v7.includes(a3, v6, v7.substring(), a4, v7);
FuzzerInjectionPoint(5);
    Math = v7;
FuzzerInjectionPoint(6);
    return f2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v10 = f2();
FuzzerInjectionPoint(9);
const v11 = f2(Math, Math, "flags");
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(11);
f2("flags", v11, v10);
FuzzerInjectionPoint(12);