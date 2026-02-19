
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array();
FuzzerInjectionPoint(2);
v2[76] = "f";
FuzzerInjectionPoint(3);
const v3 = `
FuzzerInjectionPoint(4);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(5);
`;
FuzzerInjectionPoint(6);
const v8 = {

    [v3]: v2,

    get f() {
FuzzerInjectionPoint(9);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(10);
        return JSON;
FuzzerInjectionPoint(11);
    },

};
FuzzerInjectionPoint(13);
const v9 = { ...v8 };