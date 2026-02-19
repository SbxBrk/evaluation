
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = ["object","object"];
FuzzerInjectionPoint(2);
function F3(a5, a6, a7) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    a7[0] = "toString";
FuzzerInjectionPoint(5);
    const v9 = new Date();
FuzzerInjectionPoint(6);
    v9.toLocaleDateString(a7);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v11 = new F3(v2, "object", F3);
FuzzerInjectionPoint(9);
const t8 = v11.constructor;
FuzzerInjectionPoint(10);
new t8(v2, v2, v2);
FuzzerInjectionPoint(11);