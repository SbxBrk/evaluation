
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
        const v7 = ("p").lastIndexOf();
FuzzerInjectionPoint(7);
        v7 + v7;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return f2;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v9 = f2();
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
const v11 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(14);
function f12(a13, a14) {
FuzzerInjectionPoint(15);
    %OptimizeFunctionOnNextCall(v9);
FuzzerInjectionPoint(16);
    v9();
FuzzerInjectionPoint(17);
    return a14;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
v11.toString = f12;
FuzzerInjectionPoint(20);
class C16 extends Set {

    [v11] = v11;

}