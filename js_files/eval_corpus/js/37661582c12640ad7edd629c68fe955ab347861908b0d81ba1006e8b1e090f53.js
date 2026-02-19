
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(2);
function f3(a4, a5) {
FuzzerInjectionPoint(3);
    const v9 = [102,102,"63515"];
FuzzerInjectionPoint(4);
    const v11 = Reflect.apply(String.fromCodePoint, String, v9);
FuzzerInjectionPoint(5);
    try { JSON.parse(v11); } catch (e) {}
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
v2.toString = f3;
FuzzerInjectionPoint(8);
class C14 extends Set {

    [v2] = v2;

}