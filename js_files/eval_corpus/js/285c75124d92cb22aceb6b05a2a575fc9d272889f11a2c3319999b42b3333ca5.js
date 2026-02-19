
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v3 = -9223372036854775808n ^ -9223372036854775808n;
FuzzerInjectionPoint(3);
    class C4 {

    }
FuzzerInjectionPoint(5);
    new C4(C4, v3);
FuzzerInjectionPoint(6);
    return f1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
const v7 = f1();
FuzzerInjectionPoint(10);
const v8 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(11);
function f9(a10, a11) {
FuzzerInjectionPoint(12);
    %OptimizeFunctionOnNextCall(v7);
FuzzerInjectionPoint(13);
    v7();
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
v8.toString = f9;
FuzzerInjectionPoint(16);
class C13 extends Set {

    [v8] = v8;

}