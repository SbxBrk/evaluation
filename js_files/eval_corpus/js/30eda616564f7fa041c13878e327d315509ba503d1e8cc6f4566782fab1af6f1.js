
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int8Array(2441);
FuzzerInjectionPoint(2);
const v4 = Array(2441);
FuzzerInjectionPoint(3);
function f5() {
FuzzerInjectionPoint(4);
    let v6;
FuzzerInjectionPoint(5);
    try { v6 = v4(); } catch (e) {}
FuzzerInjectionPoint(6);
    const v7 = v6 ?? v2;
FuzzerInjectionPoint(7);
    v7[1643];
FuzzerInjectionPoint(8);
    return v7;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f5();
FuzzerInjectionPoint(11);
f5();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(13);
f5();
FuzzerInjectionPoint(14);