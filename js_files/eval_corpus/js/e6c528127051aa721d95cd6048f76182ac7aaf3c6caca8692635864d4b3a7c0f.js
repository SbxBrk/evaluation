
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(3);
`;
FuzzerInjectionPoint(4);
const v6 = {

    [v0]: -1024,

    get f() {
FuzzerInjectionPoint(7);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(8);
    },

};
FuzzerInjectionPoint(10);
const v7 = { ...v6 };