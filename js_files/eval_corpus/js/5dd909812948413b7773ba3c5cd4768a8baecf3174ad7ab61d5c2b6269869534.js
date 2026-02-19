
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Array();
FuzzerInjectionPoint(2);
v3[76] = "f";
FuzzerInjectionPoint(3);
const v4 = `
FuzzerInjectionPoint(4);
    v4 >>> 232;
FuzzerInjectionPoint(5);
    try {
FuzzerInjectionPoint(6);
        v3.some(Array, Array);
FuzzerInjectionPoint(7);
    } catch(e7) {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(10);
`;
FuzzerInjectionPoint(11);
const v12 = {

    [v4]: v3,

    get f() {
FuzzerInjectionPoint(14);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(15);
    },

};
FuzzerInjectionPoint(17);
const v13 = { ...v12 };