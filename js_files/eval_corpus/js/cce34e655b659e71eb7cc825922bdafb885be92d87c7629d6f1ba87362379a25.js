
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array(172);
FuzzerInjectionPoint(2);
function f3(a4, a5, a6, a7) {
FuzzerInjectionPoint(3);
    const v9 = ({}).constructor;
FuzzerInjectionPoint(4);
    try { v9.seal(v2); } catch (e) {}
FuzzerInjectionPoint(5);
    return v2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f3();
FuzzerInjectionPoint(8);
f3();
FuzzerInjectionPoint(9);