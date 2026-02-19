
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = new BigUint64Array(10);
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    Math.atan();
FuzzerInjectionPoint(4);
    const v7 = v2--;
FuzzerInjectionPoint(5);
    Math.atan2(129, 129);
FuzzerInjectionPoint(6);
    Math.max(v7);
FuzzerInjectionPoint(7);
    Math.acosh(129);
FuzzerInjectionPoint(8);
    return f4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v11 = f4();
FuzzerInjectionPoint(11);
f4();
FuzzerInjectionPoint(12);
const v14 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(13);
function f15(a16, a17) {
FuzzerInjectionPoint(14);
    %OptimizeFunctionOnNextCall(v11);
FuzzerInjectionPoint(15);
    v11();
FuzzerInjectionPoint(16);
    return a16;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
v14.toString = f15;
FuzzerInjectionPoint(19);
class C19 extends Set {

    [v14] = v14;

}