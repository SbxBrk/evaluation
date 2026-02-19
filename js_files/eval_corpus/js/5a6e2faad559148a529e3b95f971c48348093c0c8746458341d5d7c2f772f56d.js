
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new WeakSet([[2.2250738585072014e-308,-Infinity,9.422001604371111e+307,0.07590812452980578,-4.0]]);
FuzzerInjectionPoint(2);
try { v4.add(1400662519n); } catch (e) {}
FuzzerInjectionPoint(3);
const v7 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(4);
function f8(a9, a10) {
FuzzerInjectionPoint(5);
    gc();
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
v7.toString = f8;
FuzzerInjectionPoint(8);
class C13 extends Set {

    [v7] = v7;

}