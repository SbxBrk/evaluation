
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    a2--;
FuzzerInjectionPoint(3);
    a2 % a1;
FuzzerInjectionPoint(4);
    const v5 = {};
FuzzerInjectionPoint(5);
    try { v5(f0, v5); } catch (e) {}
FuzzerInjectionPoint(6);
    return a1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v9 = new Uint8Array(255);
FuzzerInjectionPoint(9);
v9.find(f0);
FuzzerInjectionPoint(10);