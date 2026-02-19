
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    let v3 = !a2;
FuzzerInjectionPoint(3);
    v3++;
FuzzerInjectionPoint(4);
    const v5 = v3 / v3;
FuzzerInjectionPoint(5);
    v5 + v5;
FuzzerInjectionPoint(6);
    const v7 = {};
FuzzerInjectionPoint(7);
    try { v7(); } catch (e) {}
FuzzerInjectionPoint(8);
    return f0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v11 = new Uint8Array(255);
FuzzerInjectionPoint(11);
v11.reduce(f0);
FuzzerInjectionPoint(12);