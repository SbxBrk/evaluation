
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    let [v3] = v1;
FuzzerInjectionPoint(4);
    const t3 = Array(65537);
FuzzerInjectionPoint(5);
    t3.length %= ("boolean").length;
FuzzerInjectionPoint(6);
    return f2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v9 = f2();
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);
const v11 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(11);
function f12(a13, a14) {
FuzzerInjectionPoint(12);
    %OptimizeFunctionOnNextCall(v9);
FuzzerInjectionPoint(13);
    v9();
FuzzerInjectionPoint(14);
    return a14;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
v11.toString = f12;
FuzzerInjectionPoint(17);
class C16 extends Set {

    [v11] = v11;

}