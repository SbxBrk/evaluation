
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(3);
`;
FuzzerInjectionPoint(4);
const v10 = {

    [v0]: -1024,

    m(a4, a5, a6) {
FuzzerInjectionPoint(7);
        return -1024;
FuzzerInjectionPoint(8);
    },

    get f() {
FuzzerInjectionPoint(10);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(11);
        return JSON;
FuzzerInjectionPoint(12);
    },

};
FuzzerInjectionPoint(14);
const v11 = { ...v10 };