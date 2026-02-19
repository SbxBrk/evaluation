
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = -(-a2);
FuzzerInjectionPoint(3);
    const v5 = {};
FuzzerInjectionPoint(4);
    v4 * v4;
FuzzerInjectionPoint(5);
    const v7 = {};
FuzzerInjectionPoint(6);
    let v8;
FuzzerInjectionPoint(7);
    try { v8 = v7(); } catch (e) {}
FuzzerInjectionPoint(8);
    return v8;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v11 = new Uint8Array(255);
FuzzerInjectionPoint(11);
v11.find(f0);
FuzzerInjectionPoint(12);