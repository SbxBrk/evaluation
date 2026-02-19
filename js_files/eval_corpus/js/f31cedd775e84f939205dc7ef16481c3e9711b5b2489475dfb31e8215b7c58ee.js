
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v6 = new SharedArrayBuffer(9, { maxByteLength: 1073741823 });
FuzzerInjectionPoint(3);
    const v8 = new BigInt64Array(v6);
FuzzerInjectionPoint(4);
    v8.length;
FuzzerInjectionPoint(5);
    return f1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v10 = f1();
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
const v12 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(10);
function f13(a14, a15) {
FuzzerInjectionPoint(11);
    %OptimizeFunctionOnNextCall(v10);
FuzzerInjectionPoint(12);
    v10();
FuzzerInjectionPoint(13);
    return a14;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
v12.toString = f13;
FuzzerInjectionPoint(16);
class C17 extends Set {

    [v12] = v12;

}