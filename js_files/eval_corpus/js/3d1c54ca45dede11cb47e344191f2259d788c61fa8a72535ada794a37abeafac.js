
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {};
FuzzerInjectionPoint(2);
v1.f = v1;
FuzzerInjectionPoint(3);
const v2 = `
FuzzerInjectionPoint(4);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(5);
`;
FuzzerInjectionPoint(6);
const v7 = {

    [v2]: 1,

    value: v1,

    get f() {
FuzzerInjectionPoint(10);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(11);
        return JSON;
FuzzerInjectionPoint(12);
    },

};
FuzzerInjectionPoint(14);
const v8 = { ...v7 };