
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = `
FuzzerInjectionPoint(3);
        /[gab|c+]/vg;
FuzzerInjectionPoint(4);
    `;
FuzzerInjectionPoint(5);
    return eval(v4);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
try { f0(f0, f0, f0); } catch (e) {}
FuzzerInjectionPoint(8);