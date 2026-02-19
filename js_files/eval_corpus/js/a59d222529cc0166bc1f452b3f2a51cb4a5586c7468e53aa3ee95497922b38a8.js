
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
    Math.cosh(f2);
FuzzerInjectionPoint(5);
    return f2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v8 = f2();
FuzzerInjectionPoint(8);
const v9 = f2();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(v9);
FuzzerInjectionPoint(10);
f2(v9, f2, v8);
FuzzerInjectionPoint(11);
gc();
FuzzerInjectionPoint(12);
function F13(a15, a16) {
FuzzerInjectionPoint(13);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
class C17 extends F13 {

}
FuzzerInjectionPoint(17);
let v21 = [-5.0,-1000000000.0,-5.0,-4.94464798038672e+307,33.87806942460543,-0.0,1000.0,-1000000000.0,-194.7794671137351];
FuzzerInjectionPoint(18);
const v23 = new Int16Array();
FuzzerInjectionPoint(19);
function f24() {
FuzzerInjectionPoint(20);
    let v25 = /a\S/dvy;
FuzzerInjectionPoint(21);
    ({"length":v25,...v21} = v23);
FuzzerInjectionPoint(22);
    const v27 = { a: -4294967295 };
FuzzerInjectionPoint(23);
    const v28 = { maxByteLength: v25 };
FuzzerInjectionPoint(24);
    v25 ** v25;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f24();
FuzzerInjectionPoint(27);
f24();
FuzzerInjectionPoint(28);
%OptimizeMaglevOnNextCall(f24);
FuzzerInjectionPoint(29);
f24();