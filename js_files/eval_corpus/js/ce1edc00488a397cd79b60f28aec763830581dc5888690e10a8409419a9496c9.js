
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = {

    get f() {
FuzzerInjectionPoint(3);
        try { JSON.parse("number"); } catch (e) {}
FuzzerInjectionPoint(4);
        return JSON;
FuzzerInjectionPoint(5);
    },

};
FuzzerInjectionPoint(7);
const v5 = { ...v4 };