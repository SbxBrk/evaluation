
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
            return (a6 + a6)[7];
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    v9.p();
FuzzerInjectionPoint(10);
    v9.p(f3, v0);
FuzzerInjectionPoint(11);
    return f3;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v12 = f3();
FuzzerInjectionPoint(14);
f3();
FuzzerInjectionPoint(15);
const v14 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(16);
function f15(a16, a17) {
FuzzerInjectionPoint(17);
    %OptimizeFunctionOnNextCall(v12);
FuzzerInjectionPoint(18);
    v12();
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
v14.toString = f15;
FuzzerInjectionPoint(21);
class C19 extends Set {

    [v14] = v14;

}