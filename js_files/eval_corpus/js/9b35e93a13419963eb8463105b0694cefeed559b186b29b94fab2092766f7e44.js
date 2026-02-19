
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = Array();
FuzzerInjectionPoint(5);
const v4 = `
FuzzerInjectionPoint(6);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(7);
`;
FuzzerInjectionPoint(8);
const v10 = {

    arguments: v3,

    [v4]: -1024,

    get f() {
FuzzerInjectionPoint(12);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(13);
    },

};
FuzzerInjectionPoint(15);
const v12 = [580,580,580,f0];
FuzzerInjectionPoint(16);
v3[0] += Reflect.apply(v3.toSpliced, v10, v12);
FuzzerInjectionPoint(17);
const v15 = { ...v10 };