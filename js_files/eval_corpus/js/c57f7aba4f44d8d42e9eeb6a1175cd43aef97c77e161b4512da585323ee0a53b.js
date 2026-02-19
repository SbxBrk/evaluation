
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v3 = !a2;
FuzzerInjectionPoint(3);
    Date(a2);
FuzzerInjectionPoint(4);
    const v6 = v3 / v3;
FuzzerInjectionPoint(5);
    const v7 = {};
FuzzerInjectionPoint(6);
    try { v7(a2, v6); } catch (e) {}
FuzzerInjectionPoint(7);
    return v7;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v11 = new Uint8Array(255);
FuzzerInjectionPoint(10);
v11.reduce(f0);
FuzzerInjectionPoint(11);