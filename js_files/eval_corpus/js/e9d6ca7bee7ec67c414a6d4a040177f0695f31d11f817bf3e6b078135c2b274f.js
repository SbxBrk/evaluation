
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
`;
FuzzerInjectionPoint(3);
const v5 = {

    [v0]: -1024,

    get matchAll() {
FuzzerInjectionPoint(6);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(7);
        return JSON;
FuzzerInjectionPoint(8);
    },

};
FuzzerInjectionPoint(10);
const v6 = { ...v5 };