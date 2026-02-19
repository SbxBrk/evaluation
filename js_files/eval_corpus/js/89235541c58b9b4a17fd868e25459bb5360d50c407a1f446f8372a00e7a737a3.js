
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [257];
FuzzerInjectionPoint(2);
v2[2] = 9007199254740992n;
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
        let v7;
FuzzerInjectionPoint(10);
        try { v7 = JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(11);
        return v7;
FuzzerInjectionPoint(12);
    },

};
FuzzerInjectionPoint(14);
const v9 = { ...v8 };