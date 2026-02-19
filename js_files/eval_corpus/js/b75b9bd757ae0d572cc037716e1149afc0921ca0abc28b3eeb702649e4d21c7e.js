
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5, a6, a7, a8) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    a7++;
FuzzerInjectionPoint(4);
    a7++;
FuzzerInjectionPoint(5);
    const v14 = ("pv").constructor.fromCharCode(-536870912, 4294967296, F3, a8, a7);
FuzzerInjectionPoint(6);
    v14.normalize().localeCompare(v14);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F3(F3, 268435456, 3953);
FuzzerInjectionPoint(9);