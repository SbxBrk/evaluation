
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 2147483649;
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    let v2 = 10;
FuzzerInjectionPoint(4);
    const v3 = v2--;
FuzzerInjectionPoint(5);
    function f4(a5) {
FuzzerInjectionPoint(6);
        v0 -= v2;
FuzzerInjectionPoint(7);
        return v3;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f4(v3);
FuzzerInjectionPoint(10);
    return f1;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v7 = f1();
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
const v10 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(15);
function f11(a12, a13) {
FuzzerInjectionPoint(16);
    %OptimizeFunctionOnNextCall(v7);
FuzzerInjectionPoint(17);
    v7();
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
v10.toString = f11;
FuzzerInjectionPoint(20);
class C15 extends Set {

    [v10] = v10;

}