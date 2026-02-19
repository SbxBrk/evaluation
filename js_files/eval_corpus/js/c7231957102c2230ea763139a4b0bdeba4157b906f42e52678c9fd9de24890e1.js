
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v9 = {

        p(a4, a5) {
FuzzerInjectionPoint(4);
            const v6 = a5 + a5;
FuzzerInjectionPoint(5);
            v6[7]?.[v6];
FuzzerInjectionPoint(6);
            return v6;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    v9.p(v9, Uint8ClampedArray);
FuzzerInjectionPoint(10);
    v9.p();
FuzzerInjectionPoint(11);
    return f2;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v12 = f2();
FuzzerInjectionPoint(14);
f2();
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