
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = this.Number;
FuzzerInjectionPoint(2);
const v3 = new t0(ArrayBuffer);
FuzzerInjectionPoint(3);
const v5 = Array();
FuzzerInjectionPoint(4);
v5[76] = v3;
FuzzerInjectionPoint(5);
const v6 = `
FuzzerInjectionPoint(6);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(7);
`;
FuzzerInjectionPoint(8);
const v11 = {

    [v6]: v5,

    get f() {
FuzzerInjectionPoint(11);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(12);
    },

};
FuzzerInjectionPoint(14);
const v12 = { ...v11 };