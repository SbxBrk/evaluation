
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ["object","object"];
FuzzerInjectionPoint(2);
function F2(a4, a5, a6) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v8 = new Date();
FuzzerInjectionPoint(5);
    v8.toLocaleDateString(a6);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v10 = new F2(v1, "object", F2);
FuzzerInjectionPoint(8);
const t7 = v10.constructor;
FuzzerInjectionPoint(9);
new t7(v1, v1, v1);
FuzzerInjectionPoint(10);