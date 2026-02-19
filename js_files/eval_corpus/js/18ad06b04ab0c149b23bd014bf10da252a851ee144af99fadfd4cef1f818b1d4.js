
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = `number${a2}pI${-42531275}-13`;
FuzzerInjectionPoint(3);
    v5.replaceAll(v5, v5);
FuzzerInjectionPoint(4);
    return f1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f1(f1);
FuzzerInjectionPoint(7);