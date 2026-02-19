
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1073741824;
FuzzerInjectionPoint(2);
v0++;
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
            (a8 + a8).constructor;
FuzzerInjectionPoint(9);
            a8--;
FuzzerInjectionPoint(10);
            return a8[0];
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    v13.p(v5, v13);
FuzzerInjectionPoint(14);
    v13.p(f4, v0);
FuzzerInjectionPoint(15);
    return f4;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v16 = f4();
FuzzerInjectionPoint(18);
f4();
FuzzerInjectionPoint(19);
const v18 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(20);
function f19(a20, a21) {
FuzzerInjectionPoint(21);
    %OptimizeFunctionOnNextCall(v16);
FuzzerInjectionPoint(22);
    v16();
FuzzerInjectionPoint(23);
    return v0;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
v18.toString = f19;
FuzzerInjectionPoint(26);
class C23 extends Set {

    [v18] = v18;

}