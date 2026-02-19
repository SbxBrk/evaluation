
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [9007199254740992n,9007199254740992n,9007199254740992n];
FuzzerInjectionPoint(2);
v1[65537] = 9007199254740992n;
FuzzerInjectionPoint(3);
const v2 = `
FuzzerInjectionPoint(4);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(5);
`;
FuzzerInjectionPoint(6);
const v7 = {

    [v2]: v1,

    get f() {
FuzzerInjectionPoint(9);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(10);
        return v1;
FuzzerInjectionPoint(11);
    },

};
FuzzerInjectionPoint(13);
const v8 = { ...v7 };