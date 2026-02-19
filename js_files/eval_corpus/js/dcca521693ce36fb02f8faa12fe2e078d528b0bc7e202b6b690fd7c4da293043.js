
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5, a6, a7) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v9 = new Date();
FuzzerInjectionPoint(4);
    v9.toLocaleDateString(a7);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v11 = new F3(1073741824, F3, Int16Array);
FuzzerInjectionPoint(7);
const t6 = v11.constructor;
FuzzerInjectionPoint(8);
new t6(Int16Array, 1073741824, 1318);
FuzzerInjectionPoint(9);