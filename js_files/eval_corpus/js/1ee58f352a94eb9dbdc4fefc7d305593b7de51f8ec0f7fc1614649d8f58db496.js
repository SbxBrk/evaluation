
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = {

        get b() {
FuzzerInjectionPoint(4);
        },

        get f() {
FuzzerInjectionPoint(6);
        },

    };
FuzzerInjectionPoint(8);
    v3.f = v3;
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v4 = f0();
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
const v7 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(14);
function f8(a9, a10) {
FuzzerInjectionPoint(15);
    %OptimizeFunctionOnNextCall(v4);
FuzzerInjectionPoint(16);
    v4();
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
v7.toString = f8;
FuzzerInjectionPoint(19);
class C12 extends Set {

    [v7] = v7;

}