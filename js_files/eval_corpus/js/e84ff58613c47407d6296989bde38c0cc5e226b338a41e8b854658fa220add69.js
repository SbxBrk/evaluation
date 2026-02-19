
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    try { a3(Int32Array, a4); } catch (e) {}
FuzzerInjectionPoint(3);
    const v7 = ({}).constructor;
FuzzerInjectionPoint(4);
    v7.seal(a3);
FuzzerInjectionPoint(5);
    v7.freeze(a4);
FuzzerInjectionPoint(6);
    return f1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v11 = constructor();
FuzzerInjectionPoint(9);
f1(v11, f1, v11);
FuzzerInjectionPoint(10);