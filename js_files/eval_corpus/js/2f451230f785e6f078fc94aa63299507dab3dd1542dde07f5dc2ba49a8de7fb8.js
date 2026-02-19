
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new WeakMap();
FuzzerInjectionPoint(2);
const v3 = new BigInt64Array(v1, v1, WeakMap);
FuzzerInjectionPoint(3);
function f5() {
FuzzerInjectionPoint(4);
    v3.byteOffset &&= Number;
FuzzerInjectionPoint(5);
    const v6 = {};
FuzzerInjectionPoint(6);
    v6.e = v1;
FuzzerInjectionPoint(7);
    return v6;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f7() {
FuzzerInjectionPoint(10);
    const v8 = {};
FuzzerInjectionPoint(11);
    v8.constructor = f5;
FuzzerInjectionPoint(12);
    const t11 = v8.constructor;
FuzzerInjectionPoint(13);
    t11(BigInt64Array, v8);
FuzzerInjectionPoint(14);
    return f7;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v11 = f7();
FuzzerInjectionPoint(17);
f7();
FuzzerInjectionPoint(18);
const v14 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(19);
function f15(a16, a17) {
FuzzerInjectionPoint(20);
    %OptimizeFunctionOnNextCall(v11);
FuzzerInjectionPoint(21);
    v11();
FuzzerInjectionPoint(22);
    return a16;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
v14.toString = f15;
FuzzerInjectionPoint(25);
class C19 extends Set {

    [v14] = v14;

}