
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f5(a6, a7, a8) {
FuzzerInjectionPoint(3);
        a8.trimStart();
FuzzerInjectionPoint(4);
        a7 <= a6;
FuzzerInjectionPoint(5);
        return "bigint";
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    try { f5(a1, f0, f5); } catch (e) {}
FuzzerInjectionPoint(8);
    f5("boolean", "bigint", "bigint");
FuzzerInjectionPoint(9);
    %OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(10);
    f5(new.target, "536870889", "bigint");
FuzzerInjectionPoint(11);
    return "bigint";
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);