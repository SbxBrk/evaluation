
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4, a5, a6, a7) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v10 = ("undefined").constructor;
FuzzerInjectionPoint(4);
    v10.fromCharCode(1, 4294967296, F2, a7, v10).localeCompare();
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f13(a14, a15) {
FuzzerInjectionPoint(7);
    return 3953;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
F2.toString = f13;
FuzzerInjectionPoint(10);
new F2(F2, 3953, 4294967296, 3953);
FuzzerInjectionPoint(11);