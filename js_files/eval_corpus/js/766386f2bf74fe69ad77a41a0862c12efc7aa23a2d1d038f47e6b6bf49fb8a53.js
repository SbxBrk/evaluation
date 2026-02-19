
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
let v1 = -4294967295;
FuzzerInjectionPoint(4);
v1--;
FuzzerInjectionPoint(5);
function f3(a4) {
FuzzerInjectionPoint(6);
    a4 >>> a4;
FuzzerInjectionPoint(7);
    const v8 = {

        [v1](a7) {
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f3(f0);
FuzzerInjectionPoint(13);
f3();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(15);
f3();
FuzzerInjectionPoint(16);
class C12 {

}
FuzzerInjectionPoint(18);
let v15 = new BigUint64Array(64);
FuzzerInjectionPoint(19);
function f16() {
FuzzerInjectionPoint(20);
    const v18 = v15--;
FuzzerInjectionPoint(21);
    v18 % v18;
FuzzerInjectionPoint(22);
    return f16;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
const v20 = f16();
FuzzerInjectionPoint(25);
f16();
FuzzerInjectionPoint(26);
const v23 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(27);
function f24(a25, a26) {
FuzzerInjectionPoint(28);
    %OptimizeFunctionOnNextCall(v20);
FuzzerInjectionPoint(29);
    v20();
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
v23.toString = f24;
FuzzerInjectionPoint(32);
class C28 extends Set {

    [v23] = v23;

}