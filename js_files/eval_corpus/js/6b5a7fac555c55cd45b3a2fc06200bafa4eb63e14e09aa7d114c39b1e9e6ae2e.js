
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    /o(x)(x)(x)\3?/miy;
FuzzerInjectionPoint(3);
    const v5 = `
FuzzerInjectionPoint(4);
        \`symbol${f0}m\`;
FuzzerInjectionPoint(5);
    `;
FuzzerInjectionPoint(6);
    return eval(v5);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
try { f0(f0, f0, f0); } catch (e) {}
FuzzerInjectionPoint(9);
for (let i12 = 0, i13 = 29219; i13; i13--) {
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);