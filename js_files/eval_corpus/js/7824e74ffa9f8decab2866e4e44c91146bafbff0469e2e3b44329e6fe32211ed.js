
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-2.2250738585072014e-308,-2.2250738585072014e-308];
FuzzerInjectionPoint(2);
v1.unshift(v1);
FuzzerInjectionPoint(3);
const v3 = [v1,v1,-2.2250738585072014e-308,v1,-2.2250738585072014e-308];
FuzzerInjectionPoint(4);
const v5 = { f: v3 };
FuzzerInjectionPoint(5);
const v6 = `
FuzzerInjectionPoint(6);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(7);
`;
FuzzerInjectionPoint(8);
const v11 = {

    [v6]: 1,

    value: v5,

    get f() {
FuzzerInjectionPoint(12);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(13);
        return this;
FuzzerInjectionPoint(14);
    },

};
FuzzerInjectionPoint(16);
const v12 = { ...v11 };