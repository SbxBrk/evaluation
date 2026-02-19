
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([449.38450831539944,-1000000000.0,59.53626402819964,3.0,-1e-15,209053.91153648333]).splice();
FuzzerInjectionPoint(2);
const v3 = { f: v1 };
FuzzerInjectionPoint(3);
const v4 = `
FuzzerInjectionPoint(4);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(5);
`;
FuzzerInjectionPoint(6);
const v9 = {

    [v4]: 1,

    value: v3,

    get f() {
FuzzerInjectionPoint(10);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(11);
        return this;
FuzzerInjectionPoint(12);
    },

};
FuzzerInjectionPoint(14);
const v10 = { ...v9 };