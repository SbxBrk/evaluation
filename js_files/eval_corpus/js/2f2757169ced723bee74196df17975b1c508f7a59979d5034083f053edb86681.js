
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(3);
        const v4 = ~v3;
FuzzerInjectionPoint(4);
        Uint8Array[v4 | v4];
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return f1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v7 = f1();
FuzzerInjectionPoint(9);
const v8 = f1();
FuzzerInjectionPoint(10);
const v9 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(11);
function f10(a11, a12) {
FuzzerInjectionPoint(12);
    %OptimizeFunctionOnNextCall(v7);
FuzzerInjectionPoint(13);
    v8();
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
v9.toString = f10;
FuzzerInjectionPoint(16);
class C14 extends Set {

    [v9] = v9;

}