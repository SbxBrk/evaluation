
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v7 = new Date();
FuzzerInjectionPoint(4);
    v7.toLocaleDateString(a5);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v9 = new F1();
FuzzerInjectionPoint(7);
const t6 = v9.constructor;
FuzzerInjectionPoint(8);
new t6("uR", "uR", "uR");
FuzzerInjectionPoint(9);