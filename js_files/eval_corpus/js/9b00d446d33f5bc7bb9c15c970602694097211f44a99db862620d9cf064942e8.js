
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    const v7 = Array(239);
FuzzerInjectionPoint(4);
    v7.fill(239);
FuzzerInjectionPoint(5);
    v7.includes(a4, [-15,65536,-9223372036854775808]);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
v1.toString = f2;
FuzzerInjectionPoint(8);
class C11 extends Set {

    [v1] = v1;

}