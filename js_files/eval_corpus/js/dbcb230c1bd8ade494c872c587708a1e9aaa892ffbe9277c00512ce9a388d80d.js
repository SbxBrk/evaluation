
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f1() {
FuzzerInjectionPoint(5);
    for (const v3 in "2") {
FuzzerInjectionPoint(6);
        f0.hasOwnProperty(v3);
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return f1;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v5 = f1();
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
const v8 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(13);
function f9(a10, a11) {
FuzzerInjectionPoint(14);
    %OptimizeFunctionOnNextCall(v5);
FuzzerInjectionPoint(15);
    v5();
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
v8.toString = f9;
FuzzerInjectionPoint(18);
class C13 extends Set {

    [v8] = v8;

}