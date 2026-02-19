
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = ([449.38450831539944,-1000000000.0,59.53626402819964,3.0,-1e-15,209053.91153648333]).splice().flat();
FuzzerInjectionPoint(2);
const v4 = { f: v2 };
FuzzerInjectionPoint(3);
const v5 = `
FuzzerInjectionPoint(4);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(5);
`;
FuzzerInjectionPoint(6);
const v10 = {

    [v5]: 1,

    value: v4,

    get f() {
FuzzerInjectionPoint(10);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(11);
        return v5;
FuzzerInjectionPoint(12);
    },

};
FuzzerInjectionPoint(14);
const v11 = { ...v10 };