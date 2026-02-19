
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {
FuzzerInjectionPoint(2);
    Object.defineProperty(Uint32Array, SharedArrayBuffer, { enumerable: true, value: 256 });
FuzzerInjectionPoint(3);
    Object.defineProperty(SharedArrayBuffer, "c", { enumerable: true, value: -9223372036854775808 });
FuzzerInjectionPoint(4);
    return f3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v5 = f3();
FuzzerInjectionPoint(7);
const v7 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(8);
function f8(a9, a10) {
FuzzerInjectionPoint(9);
    v5();
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
v7.toString = f8;
FuzzerInjectionPoint(12);
class C12 extends Set {

    [v7] = v7;

}