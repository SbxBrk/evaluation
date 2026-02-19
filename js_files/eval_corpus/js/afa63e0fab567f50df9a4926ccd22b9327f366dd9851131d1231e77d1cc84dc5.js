
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    a2--;
FuzzerInjectionPoint(3);
    let v4 = !a2;
FuzzerInjectionPoint(4);
    v4--;
FuzzerInjectionPoint(5);
    const v6 = v4 / v4;
FuzzerInjectionPoint(6);
    v6 % v6;
FuzzerInjectionPoint(7);
    const v8 = {};
FuzzerInjectionPoint(8);
    try { v8(); } catch (e) {}
FuzzerInjectionPoint(9);
    return a1;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v12 = new Uint8Array(255);
FuzzerInjectionPoint(12);
v12.reduce(f0);
FuzzerInjectionPoint(13);