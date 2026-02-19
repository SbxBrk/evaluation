
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Proxy(Int16Array, {});
FuzzerInjectionPoint(2);
const v6 = {

    __proto__: v3,

    set a(a5) {
FuzzerInjectionPoint(5);
    },

};
FuzzerInjectionPoint(7);
const v7 = { ...v3 };