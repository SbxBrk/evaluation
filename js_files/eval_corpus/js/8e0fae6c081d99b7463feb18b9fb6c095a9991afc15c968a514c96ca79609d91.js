
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1000000000.0,281579.8326599938];
FuzzerInjectionPoint(2);
const v1 = `
FuzzerInjectionPoint(3);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(4);
`;
FuzzerInjectionPoint(5);
const v6 = {

    [v1]: v0,

    get f() {
FuzzerInjectionPoint(8);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(9);
        return v0;
FuzzerInjectionPoint(10);
    },

};
FuzzerInjectionPoint(12);
const v7 = { ...v6 };