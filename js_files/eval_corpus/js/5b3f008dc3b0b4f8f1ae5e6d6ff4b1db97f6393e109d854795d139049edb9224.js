
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    a2--;
FuzzerInjectionPoint(3);
    const v4 = !a2;
FuzzerInjectionPoint(4);
    let v5;
FuzzerInjectionPoint(5);
    try { v5 = v4(); } catch (e) {}
FuzzerInjectionPoint(6);
    return v5;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v8 = new Uint8Array(255);
FuzzerInjectionPoint(9);
v8.reduce(f0);
FuzzerInjectionPoint(10);