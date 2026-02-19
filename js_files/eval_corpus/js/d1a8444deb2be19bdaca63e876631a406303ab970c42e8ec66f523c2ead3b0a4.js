
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4, a5, a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v8 = new Date(2);
FuzzerInjectionPoint(4);
    v8.toLocaleDateString(a6);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
new F2(2, 2, "toString");
FuzzerInjectionPoint(7);
new F2();
FuzzerInjectionPoint(8);