
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        const v3 = [536870912,4];
FuzzerInjectionPoint(4);
        Math.exp(Int32Array);
FuzzerInjectionPoint(5);
        Math.log2(v3);
FuzzerInjectionPoint(6);
        return f2;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f2();
FuzzerInjectionPoint(9);
    f2();
FuzzerInjectionPoint(10);
    %OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(11);
    f2();
FuzzerInjectionPoint(12);
    return f0;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v10 = f0();
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
const v13 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(17);
Date();
FuzzerInjectionPoint(18);
function f16(a17, a18) {
FuzzerInjectionPoint(19);
    %OptimizeFunctionOnNextCall(v10);
FuzzerInjectionPoint(20);
    v10();
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
v13.toString = f16;
FuzzerInjectionPoint(23);
class C20 extends Set {

    [v13] = v13;

    static #o(a22, a23, a24, a25) {
FuzzerInjectionPoint(26);
    }

}