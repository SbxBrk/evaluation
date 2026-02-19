
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    a5[5] *= 527382.8268291543;
FuzzerInjectionPoint(3);
    return a4;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v7 = Array(77);
FuzzerInjectionPoint(6);
v7.findLast(f2);
FuzzerInjectionPoint(7);
const v9 = `
FuzzerInjectionPoint(8);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(9);
`;
FuzzerInjectionPoint(10);
const v14 = {

    [v9]: v7,

    get f() {
FuzzerInjectionPoint(13);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(14);
    },

};
FuzzerInjectionPoint(16);
const v15 = { ...v14 };