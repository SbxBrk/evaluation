
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 256;
FuzzerInjectionPoint(2);
const v1 = v0--;
FuzzerInjectionPoint(3);
const v3 = new Int8Array(v0);
FuzzerInjectionPoint(4);
function f5() {
FuzzerInjectionPoint(5);
    const v8 = ("p").constructor.bind();
FuzzerInjectionPoint(6);
    try { v8.apply(12, 12); } catch (e) {}
FuzzerInjectionPoint(7);
    v3[255] &&= v8;
FuzzerInjectionPoint(8);
    return f5;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f5();
FuzzerInjectionPoint(11);
const v11 = f5();
FuzzerInjectionPoint(12);
const v12 = [v11,v11];
FuzzerInjectionPoint(13);
const v15 = ({}).constructor.preventExtensions(v12);
FuzzerInjectionPoint(14);
v15.concat(v15, v1);
FuzzerInjectionPoint(15);
const v18 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(16);
function f19(a20, a21) {
FuzzerInjectionPoint(17);
    %OptimizeFunctionOnNextCall(v11);
FuzzerInjectionPoint(18);
    v11();
FuzzerInjectionPoint(19);
    return a21;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
v18.toString = f19;
FuzzerInjectionPoint(22);
class C23 extends Set {

    [v18] = v18;

}