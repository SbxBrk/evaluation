
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    let [v3] = v1;
FuzzerInjectionPoint(4);
    const v9 = {

        p(a5, a6) {
FuzzerInjectionPoint(6);
            a5.name;
FuzzerInjectionPoint(7);
            return 0.0;
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    let v10;
FuzzerInjectionPoint(11);
    try { v10 = v9.p(f2); } catch (e) {}
FuzzerInjectionPoint(12);
    v10.valueOf();
FuzzerInjectionPoint(13);
    const v14 = v9["p"]("p").valueOf();
FuzzerInjectionPoint(14);
    v14 / v14;
FuzzerInjectionPoint(15);
    return f2;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v16 = f2();
FuzzerInjectionPoint(18);
v16();
FuzzerInjectionPoint(19);
const v18 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(20);
function f19(a20, a21) {
FuzzerInjectionPoint(21);
    %OptimizeFunctionOnNextCall(v16);
FuzzerInjectionPoint(22);
    v16();
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
v18.toString = f19;
FuzzerInjectionPoint(25);
class C23 extends Set {

    [v18] = v18;

}