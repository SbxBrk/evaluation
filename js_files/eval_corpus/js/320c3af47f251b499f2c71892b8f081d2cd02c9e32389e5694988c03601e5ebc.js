
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = ([4294967296,1000,-4294967295,-128,-43931,-1064858258,-1380345228]).flat(1182);
FuzzerInjectionPoint(2);
const v3 = { f: v2 };
FuzzerInjectionPoint(3);
v3.b = v3;
FuzzerInjectionPoint(4);
const v4 = `
FuzzerInjectionPoint(5);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(6);
`;
FuzzerInjectionPoint(7);
const v9 = {

    [v4]: 1182,

    value: v3,

    get f() {
FuzzerInjectionPoint(11);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(12);
        return v2;
FuzzerInjectionPoint(13);
    },

};
FuzzerInjectionPoint(15);
const v10 = { ...v9 };