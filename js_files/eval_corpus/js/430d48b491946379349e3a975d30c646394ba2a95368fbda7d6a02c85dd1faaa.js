
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array(512);
FuzzerInjectionPoint(2);
const v4 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(3);
function f5(a6, a7) {
FuzzerInjectionPoint(4);
    for (const v8 of v2) {
FuzzerInjectionPoint(5);
        v2.indexOf(v8);
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return a6;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
v4.toString = f5;
FuzzerInjectionPoint(10);
class C10 extends Set {

    [v4] = v4;

}