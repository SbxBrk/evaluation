
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray();
FuzzerInjectionPoint(2);
const v6 = new Uint8Array();
FuzzerInjectionPoint(3);
function f7(a8) {
FuzzerInjectionPoint(4);
    const v9 = {};
FuzzerInjectionPoint(5);
    v9.f = v9;
FuzzerInjectionPoint(6);
    const v10 = v6[809];
FuzzerInjectionPoint(7);
    try { v10(v10, v10, 809, f7, a8, Int8Array); } catch (e) {}
FuzzerInjectionPoint(8);
    this[10] = v2;
FuzzerInjectionPoint(9);
    this[10] = 10;
FuzzerInjectionPoint(10);
    return 10;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f7(v6);
FuzzerInjectionPoint(13);
f7();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(15);
f7();
FuzzerInjectionPoint(16);