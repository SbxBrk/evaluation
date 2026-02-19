
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v4 = f0.toLocaleString(f0, f0).replace(/6(?:ab|cde)mabc|def|ghi?/vs, /xyz{1,}^xxx$/vgy);
FuzzerInjectionPoint(3);
    const v6 = v4.split.constructor;
FuzzerInjectionPoint(4);
    try { v6(v4); } catch (e) {}
FuzzerInjectionPoint(5);
    return v4;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f0();
FuzzerInjectionPoint(8);