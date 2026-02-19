
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5, a6, a7, a8) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v11 = ("undefined").constructor;
FuzzerInjectionPoint(4);
    const v12 = v11.fromCharCode(1, 4294967296, F3, a8);
FuzzerInjectionPoint(5);
    v12.isWellFormed("atan", F3, 4294967296, v12, v11);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v14 = new F3();
FuzzerInjectionPoint(8);
const t7 = v14.constructor;
FuzzerInjectionPoint(9);
new t7(-8868, -8868, "atan", -8868);
FuzzerInjectionPoint(10);