
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
for (let v2 = 0; v2 < 10; v2++) {
FuzzerInjectionPoint(7);
    new F0();
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v4 = [];
FuzzerInjectionPoint(10);
v4[1] = v4;
FuzzerInjectionPoint(11);
const v5 = `
FuzzerInjectionPoint(12);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(13);
`;
FuzzerInjectionPoint(14);
const v10 = {

    [v5]: v4,

    get f() {
FuzzerInjectionPoint(17);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(18);
        return this;
FuzzerInjectionPoint(19);
    },

};
FuzzerInjectionPoint(21);
const v11 = { ...v10 };