
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /a\nWXp/uds;
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v4 = typeof v0 === "number";
FuzzerInjectionPoint(4);
    const v5 = { e: v4 };
FuzzerInjectionPoint(5);
    return v0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);