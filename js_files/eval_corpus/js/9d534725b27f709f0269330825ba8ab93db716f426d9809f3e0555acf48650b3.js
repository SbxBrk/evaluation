
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return {};
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2() {
FuzzerInjectionPoint(5);
    const v3 = [4,3,-16,-815225792,37438];
FuzzerInjectionPoint(6);
    v3.toString = f0;
FuzzerInjectionPoint(7);
    try {
FuzzerInjectionPoint(8);
        v3 - v3;
FuzzerInjectionPoint(9);
    } catch(e5) {
FuzzerInjectionPoint(10);
    } finally {
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return v3;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(17);
f2();
FuzzerInjectionPoint(18);