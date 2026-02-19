
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1369005794,2147483649,1262125908,6];
FuzzerInjectionPoint(2);
v0[5] = constructor().Intl;
FuzzerInjectionPoint(3);
const v4 = `
FuzzerInjectionPoint(4);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(5);
`;
FuzzerInjectionPoint(6);
const v9 = {

    [v4]: v0,

    get f() {
FuzzerInjectionPoint(9);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(10);
    },

};
FuzzerInjectionPoint(12);
const v10 = { ...v9 };