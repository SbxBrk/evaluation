
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    a5[5] *= 527382.8268291543;
FuzzerInjectionPoint(3);
    return a5;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v7 = Array(77);
FuzzerInjectionPoint(6);
v7.findLast(f2);
FuzzerInjectionPoint(7);
const v9 = `
FuzzerInjectionPoint(8);
    function f10(a11) {
FuzzerInjectionPoint(9);
        ("-5").toLowerCase();
FuzzerInjectionPoint(10);
        return f10;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f10();
FuzzerInjectionPoint(13);
    %OptimizeFunctionOnNextCall(f10);
FuzzerInjectionPoint(14);
    f10();
FuzzerInjectionPoint(15);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(16);
`;
FuzzerInjectionPoint(17);
const v20 = {

    [v9]: v7,

    get f() {
FuzzerInjectionPoint(20);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(21);
    },

};
FuzzerInjectionPoint(23);
const v21 = { ...v20 };