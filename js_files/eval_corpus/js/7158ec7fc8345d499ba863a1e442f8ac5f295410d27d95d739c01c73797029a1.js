
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    let v3 = !a2;
FuzzerInjectionPoint(3);
    v3--;
FuzzerInjectionPoint(4);
    const v5 = v3 / v3;
FuzzerInjectionPoint(5);
    const v6 = {};
FuzzerInjectionPoint(6);
    try { v6(a2, v5); } catch (e) {}
FuzzerInjectionPoint(7);
    return a2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v10 = new Uint8Array(255);
FuzzerInjectionPoint(10);
v10.reduce(f0);
FuzzerInjectionPoint(11);