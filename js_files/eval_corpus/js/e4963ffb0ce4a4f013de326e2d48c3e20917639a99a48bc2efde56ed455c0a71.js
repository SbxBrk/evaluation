
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(2);
    a6[5] *= 527382.8268291543;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v7 = Array(4096);
FuzzerInjectionPoint(5);
v7.findLast(f3);
FuzzerInjectionPoint(6);
const v9 = `
FuzzerInjectionPoint(7);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(8);
`;
FuzzerInjectionPoint(9);
const v14 = {

    [v9]: v7,

    get f() {
FuzzerInjectionPoint(12);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(13);
    },

};
FuzzerInjectionPoint(15);
const v15 = { ...v14 };