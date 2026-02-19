
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor().Intl.NumberFormat;
FuzzerInjectionPoint(2);
const v7 = t0().formatRange(14, 2040);
FuzzerInjectionPoint(3);
const v11 = {

    [v7](a9, a10) {
FuzzerInjectionPoint(5);
    },

};