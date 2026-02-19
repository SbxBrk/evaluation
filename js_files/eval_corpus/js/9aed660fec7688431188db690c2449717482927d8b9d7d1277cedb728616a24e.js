
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    a2++;
FuzzerInjectionPoint(3);
    const v4 = -a2;
FuzzerInjectionPoint(4);
    const v5 = v4 / v4;
FuzzerInjectionPoint(5);
    const v6 = {};
FuzzerInjectionPoint(6);
    try { v6(a2, v5); } catch (e) {}
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v10 = new Uint8Array(255);
FuzzerInjectionPoint(9);
v10.find(f0);
FuzzerInjectionPoint(10);