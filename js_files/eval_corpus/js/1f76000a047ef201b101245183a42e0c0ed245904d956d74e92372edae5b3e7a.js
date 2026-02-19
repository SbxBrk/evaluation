
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
function f3(a4, a5) {
FuzzerInjectionPoint(4);
    return "search";
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
C2.toString = f3;
FuzzerInjectionPoint(7);
function F6(a8, a9, a10, a11) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v12 = `
FuzzerInjectionPoint(11);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(12);
`;
FuzzerInjectionPoint(13);
F6.ignorePunctuation = -7239n;
FuzzerInjectionPoint(14);
F6.usage = C2;
FuzzerInjectionPoint(15);
const v18 = {

    ["buffer"](a16) {
FuzzerInjectionPoint(17);
        a16.localeCompare(F6, F6, F6);
FuzzerInjectionPoint(18);
    },

};
FuzzerInjectionPoint(20);
v18.buffer(v12);