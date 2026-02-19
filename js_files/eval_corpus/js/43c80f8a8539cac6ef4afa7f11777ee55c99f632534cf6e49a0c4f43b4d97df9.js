
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    a2 & a2;
FuzzerInjectionPoint(3);
    const v5 = arguments.prototype;
FuzzerInjectionPoint(4);
    try { v5.map(a3); } catch (e) {}
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v9 = new Uint8Array(255);
FuzzerInjectionPoint(7);
v9.find(f1);
FuzzerInjectionPoint(8);