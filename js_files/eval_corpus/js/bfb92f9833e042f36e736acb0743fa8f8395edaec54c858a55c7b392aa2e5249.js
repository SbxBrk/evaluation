
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(3);
`;
FuzzerInjectionPoint(4);
const v2 = /8a??/dvy;
FuzzerInjectionPoint(5);
const v7 = {

    [-1024]: v2,

    [v0]: -1024,

    get f() {
FuzzerInjectionPoint(9);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(10);
        return -1024;
FuzzerInjectionPoint(11);
    },

};
FuzzerInjectionPoint(13);
const v8 = { ...v7 };