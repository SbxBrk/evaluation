
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array(1, 1);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    const v4 = v2.length;
FuzzerInjectionPoint(4);
    try { (1)["cbrt"](); } catch (e) {}
FuzzerInjectionPoint(5);
    const v7 = !v4;
FuzzerInjectionPoint(6);
    return v7 && v7;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f3();
FuzzerInjectionPoint(9);
f3();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(11);
f3();
FuzzerInjectionPoint(12);