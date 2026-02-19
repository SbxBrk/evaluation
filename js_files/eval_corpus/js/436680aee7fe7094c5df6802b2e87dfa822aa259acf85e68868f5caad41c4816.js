
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = `
FuzzerInjectionPoint(3);
        const t2 = \`symbol${f0}m\`;
FuzzerInjectionPoint(4);
        delete t2[1];
FuzzerInjectionPoint(5);
    `;
FuzzerInjectionPoint(6);
    eval(v4);
FuzzerInjectionPoint(7);
    return a1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
try { f0(); } catch (e) {}
FuzzerInjectionPoint(10);
for (let i12 = 0, i13 = 10; i13; i13--) {
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);