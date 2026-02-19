
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v3 = [4079,2.2250738585072014e-308,C1];
FuzzerInjectionPoint(4);
const v4 = `
FuzzerInjectionPoint(5);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(6);
`;
FuzzerInjectionPoint(7);
const v9 = {

    [v4]: v3,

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