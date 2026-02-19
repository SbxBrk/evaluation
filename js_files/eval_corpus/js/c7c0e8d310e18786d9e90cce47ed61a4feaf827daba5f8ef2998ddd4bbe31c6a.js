
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
const v2 = v1.entries();
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    let [v4] = v2;
FuzzerInjectionPoint(5);
    return f3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v5 = f3();
FuzzerInjectionPoint(8);
v5();
FuzzerInjectionPoint(9);
const v7 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(10);
function f8(a9, a10) {
FuzzerInjectionPoint(11);
    %OptimizeFunctionOnNextCall(v5);
FuzzerInjectionPoint(12);
    v5();
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
v7.toString = f8;
FuzzerInjectionPoint(15);
class C12 extends Set {

    [v7] = v7;

}