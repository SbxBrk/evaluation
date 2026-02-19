
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v3 = a2--;
FuzzerInjectionPoint(3);
    let v4 = -a2;
FuzzerInjectionPoint(4);
    v4--;
FuzzerInjectionPoint(5);
    const v6 = v4 / v3;
FuzzerInjectionPoint(6);
    const v7 = {};
FuzzerInjectionPoint(7);
    try { v7(a2, v6); } catch (e) {}
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v11 = new Uint8Array(255);
FuzzerInjectionPoint(10);
v11.find(f0);
FuzzerInjectionPoint(11);