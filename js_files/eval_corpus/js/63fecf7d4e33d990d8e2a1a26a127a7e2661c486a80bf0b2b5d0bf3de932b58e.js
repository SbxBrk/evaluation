
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = {};
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    Object.defineProperty(SharedArrayBuffer, "c", { enumerable: true, value: -9223372036854775808 });
FuzzerInjectionPoint(4);
    typeof true === "undefined";
FuzzerInjectionPoint(5);
    0 << v2;
FuzzerInjectionPoint(6);
    return f4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v10 = f4();
FuzzerInjectionPoint(9);
f4();
FuzzerInjectionPoint(10);
const v13 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(11);
function f14(a15, a16) {
FuzzerInjectionPoint(12);
    %OptimizeFunctionOnNextCall(v10);
FuzzerInjectionPoint(13);
    v10();
FuzzerInjectionPoint(14);
    return a15;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
v13.toString = f14;
FuzzerInjectionPoint(17);
class C18 extends Set {

    [v13] = v13;

}