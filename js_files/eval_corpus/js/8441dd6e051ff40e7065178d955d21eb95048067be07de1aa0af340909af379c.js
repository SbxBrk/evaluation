
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([1241390054,7,14,4294967296,-1409788010,-10,1073741823,-9]).flat();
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
        return JSON;
FuzzerInjectionPoint(12);
    },

};
FuzzerInjectionPoint(14);
const v10 = { ...v9 };