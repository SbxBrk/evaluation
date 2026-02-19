
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v7 = ["cs","cs"];
FuzzerInjectionPoint(5);
Reflect.apply(("-16").localeCompare, F2, v7);
FuzzerInjectionPoint(6);