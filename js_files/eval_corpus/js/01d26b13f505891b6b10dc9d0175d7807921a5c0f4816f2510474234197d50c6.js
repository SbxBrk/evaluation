
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    /\8foo[z]*/gi;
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
try { f0(); } catch (e) {}
FuzzerInjectionPoint(9);
for (let i12 = 0, i13 = 10; i13; i13--) {
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);