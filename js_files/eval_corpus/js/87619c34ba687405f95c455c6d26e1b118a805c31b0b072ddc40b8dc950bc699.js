
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-33956,960854531,268435440];
FuzzerInjectionPoint(2);
const v2 = `
FuzzerInjectionPoint(3);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(4);
`;
FuzzerInjectionPoint(5);
const v4 = v2.substring(BigInt64Array, v1);
FuzzerInjectionPoint(6);
const v8 = {

    [v2]: v4,

    get f() {
FuzzerInjectionPoint(9);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(10);
        return this;
FuzzerInjectionPoint(11);
    },

};
FuzzerInjectionPoint(13);
const v9 = { ...v8 };