
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v5 = -(-(a2 | a2));
FuzzerInjectionPoint(3);
    v5 * v5;
FuzzerInjectionPoint(4);
    const v7 = {};
FuzzerInjectionPoint(5);
    try { v7(); } catch (e) {}
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v11 = new Uint8Array(255);
FuzzerInjectionPoint(8);
v11.find(f0);
FuzzerInjectionPoint(9);