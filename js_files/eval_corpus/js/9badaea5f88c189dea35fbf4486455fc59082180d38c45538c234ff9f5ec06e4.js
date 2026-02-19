
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(3);
        v3 >>>= 512;
FuzzerInjectionPoint(4);
        --v3;
FuzzerInjectionPoint(5);
        --v3;
FuzzerInjectionPoint(6);
        ("p").lastIndexOf();
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return f2;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v8 = f2();
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
const v10 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(13);
function f11(a12, a13) {
FuzzerInjectionPoint(14);
    %OptimizeFunctionOnNextCall(v8);
FuzzerInjectionPoint(15);
    v8();
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
v10.toString = f11;
FuzzerInjectionPoint(18);
class C15 extends Set {

    [v10] = v10;

}