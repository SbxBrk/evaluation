
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1073741824;
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    const v8 = {

        p(a5, a6) {
FuzzerInjectionPoint(6);
            a6.length;
FuzzerInjectionPoint(7);
            return a5;
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    v8.p(f3, v0);
FuzzerInjectionPoint(11);
    v8["p"]("p", "p");
FuzzerInjectionPoint(12);
    return f3;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v12 = f3();
FuzzerInjectionPoint(15);
f3();
FuzzerInjectionPoint(16);
const v14 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(17);
function f15(a16, a17) {
FuzzerInjectionPoint(18);
    %OptimizeFunctionOnNextCall(v12);
FuzzerInjectionPoint(19);
    v12();
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
v14.toString = f15;
FuzzerInjectionPoint(22);
class C19 extends Set {

    [v14] = v14;

}