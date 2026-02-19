
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = ["object"];
FuzzerInjectionPoint(2);
function F3(a5, a6, a7) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    a5.unshift("object");
FuzzerInjectionPoint(5);
    a7[0] = "toString";
FuzzerInjectionPoint(6);
    const v10 = new Date();
FuzzerInjectionPoint(7);
    v10.toLocaleDateString(a7);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v12 = new F3(v2, "object", F3);
FuzzerInjectionPoint(10);
const t9 = v12.constructor;
FuzzerInjectionPoint(11);
new t9(v2, v2, v2);
FuzzerInjectionPoint(12);