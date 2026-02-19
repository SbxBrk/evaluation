
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(3);
`;
FuzzerInjectionPoint(4);
const v5 = {

    ...v0,

    get f() {
FuzzerInjectionPoint(7);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(8);
        return v0;
FuzzerInjectionPoint(9);
    },

};
FuzzerInjectionPoint(11);
const v6 = { ...v5 };