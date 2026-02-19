
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(3);
        Uint8Array[1 % v3];
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    return f1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v6 = f1();
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
const v8 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(10);
function f9(a10, a11) {
FuzzerInjectionPoint(11);
    %OptimizeFunctionOnNextCall(v6);
FuzzerInjectionPoint(12);
    f1();
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
v8.toString = f9;
FuzzerInjectionPoint(15);
class C13 extends v6 {

    [v8] = v8;

}