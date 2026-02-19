
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = `
FuzzerInjectionPoint(3);
        { ...118 } !== a3;
FuzzerInjectionPoint(4);
    `;
FuzzerInjectionPoint(5);
    eval(v4);
FuzzerInjectionPoint(6);
    return f1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
try { f1(); } catch (e) {}
FuzzerInjectionPoint(9);