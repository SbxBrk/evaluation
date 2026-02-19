
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = new F0();
FuzzerInjectionPoint(5);
const v4 = `
FuzzerInjectionPoint(6);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(7);
`;
FuzzerInjectionPoint(8);
const v9 = {

    [v4]: v3,

    get f() {
FuzzerInjectionPoint(11);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(12);
    },

};
FuzzerInjectionPoint(14);
const v10 = { ...v9 };