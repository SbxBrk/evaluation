
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = [-5.665204741479819,-361937.2248606356,-6.039942080257212,-2.2250738585072014e-308,5.11558419492054,0.2995264743660023,-8.165619812394745];
FuzzerInjectionPoint(2);
class C1 {

    p(a3, a4) {
FuzzerInjectionPoint(4);
        for (; -(v0--);) {
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
const v7 = new C1();
FuzzerInjectionPoint(9);
function f8() {
FuzzerInjectionPoint(10);
    const v13 = {

        p(a10, a11) {
FuzzerInjectionPoint(12);
            v7.p(this, a10, a11);
FuzzerInjectionPoint(13);
            return f8;
FuzzerInjectionPoint(14);
        },

    };
FuzzerInjectionPoint(16);
    v13.p();
FuzzerInjectionPoint(17);
    return f8;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v15 = f8();
FuzzerInjectionPoint(20);
f8();
FuzzerInjectionPoint(21);
const v18 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(22);
function f19(a20, a21) {
FuzzerInjectionPoint(23);
    %OptimizeFunctionOnNextCall(v15);
FuzzerInjectionPoint(24);
    v15();
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
v18.toString = f19;
FuzzerInjectionPoint(27);
class C23 extends Set {

    [v18] = v18;

}