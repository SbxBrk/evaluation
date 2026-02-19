
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([1241390054,7,14,4294967296,-1409788010,-10,1073741823,-9]).flat();
FuzzerInjectionPoint(2);
v1.splice(v1);
FuzzerInjectionPoint(3);
const v4 = { f: v1 };
FuzzerInjectionPoint(4);
const v5 = `
FuzzerInjectionPoint(5);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(6);
`;
FuzzerInjectionPoint(7);
const v10 = {

    [v5]: 1,

    value: v4,

    get f() {
FuzzerInjectionPoint(11);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(12);
        return v1;
FuzzerInjectionPoint(13);
    },

};
FuzzerInjectionPoint(15);
const v11 = { ...v10 };