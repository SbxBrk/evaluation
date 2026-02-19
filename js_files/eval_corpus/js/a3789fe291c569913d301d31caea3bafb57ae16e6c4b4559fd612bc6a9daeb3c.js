
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Set();
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    Uint8ClampedArray[new.target] %= 512;
FuzzerInjectionPoint(4);
    let [v6] = v3;
FuzzerInjectionPoint(5);
    return f4;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v7 = f4();
FuzzerInjectionPoint(8);
f4();
FuzzerInjectionPoint(9);
const v9 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(10);
function f10(a11, a12) {
FuzzerInjectionPoint(11);
    %OptimizeFunctionOnNextCall(v7);
FuzzerInjectionPoint(12);
    v7();
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
v9.toString = f10;
FuzzerInjectionPoint(15);
class C14 extends Set {

    [v9] = v9;

}