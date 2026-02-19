
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(1073741824);
FuzzerInjectionPoint(2);
const v3 = `
FuzzerInjectionPoint(3);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(4);
`;
FuzzerInjectionPoint(5);
const v8 = {

    [v3]: v2,

    get value() {
FuzzerInjectionPoint(8);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(9);
        return v2;
FuzzerInjectionPoint(10);
    },

};
FuzzerInjectionPoint(12);
const v9 = { ...v8 };