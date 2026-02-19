
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = {

        get f() {
FuzzerInjectionPoint(4);
        },

    };
FuzzerInjectionPoint(6);
    return f0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v3 = f0();
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
const v6 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(11);
function f7(a8, a9) {
FuzzerInjectionPoint(12);
    %OptimizeFunctionOnNextCall(v3);
FuzzerInjectionPoint(13);
    v3();
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
v6.toString = f7;
FuzzerInjectionPoint(16);
class C11 extends Set {

    [v6] = v6;

}