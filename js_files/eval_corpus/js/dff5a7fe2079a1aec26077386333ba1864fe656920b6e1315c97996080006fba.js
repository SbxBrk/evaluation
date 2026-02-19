
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Float64Array {

}
FuzzerInjectionPoint(3);
const v3 = Array();
FuzzerInjectionPoint(4);
v3[76] = C1;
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
        return Array;
FuzzerInjectionPoint(13);
    },

};
FuzzerInjectionPoint(15);
const v10 = { ...v9 };