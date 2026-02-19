
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [4294967296,1000,-4294967295,-128,-43931,-1064858258,-1380345228];
FuzzerInjectionPoint(2);
v1[0] = v1;
FuzzerInjectionPoint(3);
const v2 = v1.flat(1182);
FuzzerInjectionPoint(4);
const v3 = { f: v2 };
FuzzerInjectionPoint(5);
const v4 = `
FuzzerInjectionPoint(6);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(7);
`;
FuzzerInjectionPoint(8);
const v9 = {

    [v4]: 1182,

    value: v3,

    get f() {
FuzzerInjectionPoint(12);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(13);
        return JSON;
FuzzerInjectionPoint(14);
    },

};
FuzzerInjectionPoint(16);
const v10 = { ...v9 };