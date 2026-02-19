
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = -9223372036854775808n | -9223372036854775808n;
FuzzerInjectionPoint(3);
    const v5 = { defineProperty: v4 };
FuzzerInjectionPoint(4);
    try { v5(a2, a1, v4, f0); } catch (e) {}
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v9 = new Uint8Array(255);
FuzzerInjectionPoint(7);
v9.reduce(f0);
FuzzerInjectionPoint(8);