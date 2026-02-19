
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4, a5, a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v9 = ("undefined").constructor.fromCharCode(a5, 4294967296);
FuzzerInjectionPoint(4);
    v9[1].localeCompare(v9);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
new F1();
FuzzerInjectionPoint(7);