
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1073741824];
FuzzerInjectionPoint(2);
const v1 = v0.flat(v0);
FuzzerInjectionPoint(3);
const v2 = { f: v1 };
FuzzerInjectionPoint(4);
const v3 = `
FuzzerInjectionPoint(5);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(6);
`;
FuzzerInjectionPoint(7);
const v9 = {

    [v3]: -1024,

    value: v2,

    get f() {
FuzzerInjectionPoint(11);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(12);
    },

};
FuzzerInjectionPoint(14);
const v10 = { ...v9 };