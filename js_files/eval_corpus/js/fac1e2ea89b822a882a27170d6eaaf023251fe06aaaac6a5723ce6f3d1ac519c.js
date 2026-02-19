
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([-1073741824]).flat();
FuzzerInjectionPoint(2);
const v2 = { f: v1 };
FuzzerInjectionPoint(3);
const v3 = `
FuzzerInjectionPoint(4);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(5);
`;
FuzzerInjectionPoint(6);
const v9 = {

    [v3]: -1024,

    value: v2,

    get f() {
FuzzerInjectionPoint(10);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(11);
        return v3;
FuzzerInjectionPoint(12);
    },

};
FuzzerInjectionPoint(14);
const v10 = v9.value;
FuzzerInjectionPoint(15);
v10.b = v10;
FuzzerInjectionPoint(16);
const v11 = { ...v9 };