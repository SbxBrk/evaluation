
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1073741824;
FuzzerInjectionPoint(2);
const v1 = v0++;
FuzzerInjectionPoint(3);
const v3 = new Set();
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    let [v5] = v3;
FuzzerInjectionPoint(6);
    const v13 = {

        p(a7, a8) {
FuzzerInjectionPoint(8);
            (a8 + a8)[7];
FuzzerInjectionPoint(9);
            a8--;
FuzzerInjectionPoint(10);
            a8[0];
FuzzerInjectionPoint(11);
            return v3;
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    v13.p(v13, v13, v0, f4);
FuzzerInjectionPoint(15);
    v13.p(f4, v0);
FuzzerInjectionPoint(16);
    return f4;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v16 = f4();
FuzzerInjectionPoint(19);
f4();
FuzzerInjectionPoint(20);
const v18 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(21);
function f19(a20, a21) {
FuzzerInjectionPoint(22);
    %OptimizeFunctionOnNextCall(v16);
FuzzerInjectionPoint(23);
    v16();
FuzzerInjectionPoint(24);
    return v1;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
v18.toString = f19;
FuzzerInjectionPoint(27);
class C23 extends Set {

    [v18] = v18;

}