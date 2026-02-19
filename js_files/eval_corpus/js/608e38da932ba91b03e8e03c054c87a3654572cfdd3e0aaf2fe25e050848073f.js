
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = {

    ["536870888"](a2, a3) {
FuzzerInjectionPoint(3);
    },

};
FuzzerInjectionPoint(5);
const v7 = new Proxy(v4, {});
FuzzerInjectionPoint(6);
const v8 = { ...v7 };