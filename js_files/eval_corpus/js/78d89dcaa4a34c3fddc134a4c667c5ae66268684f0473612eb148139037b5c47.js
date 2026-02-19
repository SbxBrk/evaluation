
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3(a4, a5) {
FuzzerInjectionPoint(5);
    const v13 = {

        [a4]: F0,

        toString(a7, a8, a9, a10) {
FuzzerInjectionPoint(8);
            Date.UTC(0);
FuzzerInjectionPoint(9);
            return a7;
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    return v13;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f3(f3());