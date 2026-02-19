
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = `
FuzzerInjectionPoint(2);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(3);
`;
FuzzerInjectionPoint(4);
const v6 = {

    get f() {
FuzzerInjectionPoint(6);
        try { JSON.parse(v1, 4096); } catch (e) {}
FuzzerInjectionPoint(7);
        return this;
FuzzerInjectionPoint(8);
    },

};
FuzzerInjectionPoint(10);
const v7 = { ...v6 };