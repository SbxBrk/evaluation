
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v6 = (a2 >>> a2++) / -a2;
FuzzerInjectionPoint(3);
    const v7 = {};
FuzzerInjectionPoint(4);
    try { v7(a2, v6); } catch (e) {}
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v11 = new Uint8Array(255);
FuzzerInjectionPoint(7);
v11.find(f0);
FuzzerInjectionPoint(8);