
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint8Array(16);
FuzzerInjectionPoint(2);
function f4(a5) {
FuzzerInjectionPoint(3);
    const v6 = {};
FuzzerInjectionPoint(4);
    v6.f = v6;
FuzzerInjectionPoint(5);
    const v7 = v3[809];
FuzzerInjectionPoint(6);
    try { v7(v7); } catch (e) {}
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f4(v3);
FuzzerInjectionPoint(9);
f4(f4);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(11);
f4();
FuzzerInjectionPoint(12);