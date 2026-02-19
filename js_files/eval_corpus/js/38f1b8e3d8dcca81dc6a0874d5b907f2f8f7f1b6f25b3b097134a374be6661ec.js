
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    let [v3] = v1;
FuzzerInjectionPoint(4);
    const v5 = new BigInt64Array();
FuzzerInjectionPoint(5);
    let v6 = v5[1032907972];
FuzzerInjectionPoint(6);
    v6--;
FuzzerInjectionPoint(7);
    return f2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v8 = f2();
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);
const v10 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(12);
function f11(a12, a13) {
FuzzerInjectionPoint(13);
    %OptimizeFunctionOnNextCall(v8);
FuzzerInjectionPoint(14);
    v8();
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
v10.toString = f11;
FuzzerInjectionPoint(17);
class C15 extends Set {

    [v10] = v10;

}