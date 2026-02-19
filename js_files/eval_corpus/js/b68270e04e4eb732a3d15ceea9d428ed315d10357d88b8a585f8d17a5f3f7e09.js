
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new BigUint64Array();
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
let v5 = undefined;
FuzzerInjectionPoint(5);
v5 = f4;
FuzzerInjectionPoint(6);
new Int32Array();
FuzzerInjectionPoint(7);
class C8 {

}
FuzzerInjectionPoint(9);
class C9 extends C8 {

}
FuzzerInjectionPoint(11);
function f10(a11, a12) {
FuzzerInjectionPoint(12);
    const v13 = { e: C9 };
FuzzerInjectionPoint(13);
    const v14 = v13.e;
FuzzerInjectionPoint(14);
    try { v14.apply(); } catch (e) {}
FuzzerInjectionPoint(15);
    new v14();
FuzzerInjectionPoint(16);
    const t15 = v13.e;
FuzzerInjectionPoint(17);
    new t15();
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f10();
FuzzerInjectionPoint(20);
f10();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f10);
FuzzerInjectionPoint(22);
f10();