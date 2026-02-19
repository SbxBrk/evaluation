
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = {};
FuzzerInjectionPoint(3);
    v1.b = v1;
FuzzerInjectionPoint(4);
    class C2 {

    }
FuzzerInjectionPoint(6);
    `bigint${Math}b${C2}boolean`;
FuzzerInjectionPoint(7);
    Math.log10(Math);
FuzzerInjectionPoint(8);
    -v1;
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v7 = f0();
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
const v10 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(14);
function f11(a12, a13) {
FuzzerInjectionPoint(15);
    %OptimizeFunctionOnNextCall(v7);
FuzzerInjectionPoint(16);
    v7();
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
v10.toString = f11;
FuzzerInjectionPoint(19);
class C15 extends Set {

    [v10] = v10;

}