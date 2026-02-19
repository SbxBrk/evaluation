
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2(a3, a4) {
FuzzerInjectionPoint(5);
    const v5 = `
FuzzerInjectionPoint(6);
        /a\nb\bc/my;
FuzzerInjectionPoint(7);
    `;
FuzzerInjectionPoint(8);
    return JSON.stringify({ type: v5 });
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0.toString = f2;
FuzzerInjectionPoint(11);
function F10(a12, a13, a14) {
FuzzerInjectionPoint(12);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(13);
    const v15 = a12.constructor;
FuzzerInjectionPoint(14);
    try { v15(f0); } catch (e) {}
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
new F10(F10);
FuzzerInjectionPoint(17);