
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    const v7 = new SharedArrayBuffer(8);
FuzzerInjectionPoint(4);
    const v9 = new Int16Array(v7);
FuzzerInjectionPoint(5);
    v9.fill();
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
v1.toString = f2;
FuzzerInjectionPoint(8);
class C11 extends Set {

    [v1] = v1;

}