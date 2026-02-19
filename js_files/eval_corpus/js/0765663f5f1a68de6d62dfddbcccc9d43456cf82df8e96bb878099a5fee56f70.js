
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        return f0;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v2 = [3.0,-1.7091760072379147e+308,-0.600080135423779,-4.0,2.220446049250313e-16,-2.2250738585072014e-308];
FuzzerInjectionPoint(6);
    const v6 = {

        o(a4) {
FuzzerInjectionPoint(8);
            for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            return v2;
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    return f1;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v9 = Array();
FuzzerInjectionPoint(16);
const v10 = `
FuzzerInjectionPoint(17);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(18);
`;
FuzzerInjectionPoint(19);
const v16 = {

    arguments: v9,

    [v10]: -1024,

    get f() {
FuzzerInjectionPoint(23);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(24);
        return v9;
FuzzerInjectionPoint(25);
    },

};
FuzzerInjectionPoint(27);
const v18 = [580,580,580,f0];
FuzzerInjectionPoint(28);
v9[0] += Reflect.apply(v9.toSpliced, v16, v18);
FuzzerInjectionPoint(29);
const v21 = { ...v16 };