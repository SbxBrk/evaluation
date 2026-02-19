
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = {

    ["buffer"](a3) {
FuzzerInjectionPoint(3);
        a3.localeCompare("bigint", "bigint");
FuzzerInjectionPoint(4);
    },

};
FuzzerInjectionPoint(6);
v5.buffer("buffer");