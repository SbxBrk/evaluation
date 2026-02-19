
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = 1.7976931348623157e+308 !== 10;
FuzzerInjectionPoint(2);
const v3 = `
FuzzerInjectionPoint(3);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(4);
`;
FuzzerInjectionPoint(5);
const v8 = {

    [v3]: v2,

    get f() {
FuzzerInjectionPoint(8);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(9);
        return 10;
FuzzerInjectionPoint(10);
    },

};
FuzzerInjectionPoint(12);
const v9 = { ...v8 };