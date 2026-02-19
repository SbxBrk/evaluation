
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = {

    [1073741824](a2) {
FuzzerInjectionPoint(3);
    },

};
FuzzerInjectionPoint(5);
const v4 = v3[1073741824];
FuzzerInjectionPoint(6);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(7);
    return 1073741824;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v11 = f7.constructor;
FuzzerInjectionPoint(10);
try { v11(undefined, undefined, v4, Math); } catch (e) {}