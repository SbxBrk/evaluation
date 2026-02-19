
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v3 = -a2;
FuzzerInjectionPoint(3);
    const v4 = v3 & v3;
FuzzerInjectionPoint(4);
    const v5 = {};
FuzzerInjectionPoint(5);
    let v6;
FuzzerInjectionPoint(6);
    try { v6 = v5(a2, v4); } catch (e) {}
FuzzerInjectionPoint(7);
    return v6;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v9 = new Uint8Array(255);
FuzzerInjectionPoint(10);
v9.find(f0);
FuzzerInjectionPoint(11);