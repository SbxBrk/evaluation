
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v3 = {

        get b() {
FuzzerInjectionPoint(4);
        },

    };
FuzzerInjectionPoint(6);
    return f1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v4 = f1();
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
const v7 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(11);
function f8(a9, a10) {
FuzzerInjectionPoint(12);
    %OptimizeFunctionOnNextCall(v4);
FuzzerInjectionPoint(13);
    v4();
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
v7.toString = f8;
FuzzerInjectionPoint(16);
class C12 extends Set {

    [v7] = v7;

}