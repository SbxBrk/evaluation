
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = `
FuzzerInjectionPoint(3);
        function f5(a6, a7) {
FuzzerInjectionPoint(4);
            /a\nb\bc/musgy;
FuzzerInjectionPoint(5);
            return f5;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
    `;
FuzzerInjectionPoint(8);
    return eval(v4);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
try { f0(); } catch (e) {}
FuzzerInjectionPoint(11);