
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return 255n;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F2() {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
F2.valueOf = f1;
FuzzerInjectionPoint(8);
const v4 = `
FuzzerInjectionPoint(9);
    function F5(a7, a8, a9, a10) {
FuzzerInjectionPoint(10);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    F5 <= F2;
FuzzerInjectionPoint(13);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(14);
`;
FuzzerInjectionPoint(15);
eval(v4);
FuzzerInjectionPoint(16);