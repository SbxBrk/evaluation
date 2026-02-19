
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    const v4 = `
FuzzerInjectionPoint(4);
        { ...v0 } !== a3;
FuzzerInjectionPoint(5);
    `;
FuzzerInjectionPoint(6);
    eval(v4);
FuzzerInjectionPoint(7);
    return f1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
try { f1(); } catch (e) {}
FuzzerInjectionPoint(10);