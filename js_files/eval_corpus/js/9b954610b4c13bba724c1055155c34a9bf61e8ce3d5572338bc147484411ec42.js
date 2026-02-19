
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1073741824;
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    const v9 = {

        p(a5, a6) {
FuzzerInjectionPoint(6);
            a6--;
FuzzerInjectionPoint(7);
            class C8 {

                4294967296;

            }
FuzzerInjectionPoint(10);
            return f3;
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    v9.p(f3, v0);
FuzzerInjectionPoint(14);
    return f3;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v11 = f3();
FuzzerInjectionPoint(17);
f3();
FuzzerInjectionPoint(18);
const v13 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(19);
function f14(a15, a16) {
FuzzerInjectionPoint(20);
    %OptimizeFunctionOnNextCall(v11);
FuzzerInjectionPoint(21);
    v11();
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
v13.toString = f14;
FuzzerInjectionPoint(24);
class C18 extends Set {

    [v13] = v13;

}