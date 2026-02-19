
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [9,9,9,9,9];
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    const v5 = `
FuzzerInjectionPoint(4);
        { ...v1, maxByteLength: 9 } !== a4;
FuzzerInjectionPoint(5);
    `;
FuzzerInjectionPoint(6);
    eval(v5);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
try { f2(); } catch (e) {}
FuzzerInjectionPoint(9);