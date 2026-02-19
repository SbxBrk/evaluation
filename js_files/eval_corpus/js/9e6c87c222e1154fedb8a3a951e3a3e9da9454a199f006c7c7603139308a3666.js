
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
v0[2] = v0;
FuzzerInjectionPoint(3);
const v1 = [v0];
FuzzerInjectionPoint(4);
const v2 = `
FuzzerInjectionPoint(5);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(6);
`;
FuzzerInjectionPoint(7);
const v7 = {

    [v2]: v1,

    get f() {
FuzzerInjectionPoint(10);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(11);
        return this;
FuzzerInjectionPoint(12);
    },

};
FuzzerInjectionPoint(14);
const v8 = { ...v7 };