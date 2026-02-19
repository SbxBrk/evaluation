
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 extends C0 {

}
FuzzerInjectionPoint(5);
class C2 extends C1 {

}
FuzzerInjectionPoint(7);
function f3() {
FuzzerInjectionPoint(8);
    const v6 = C2 && 4;
FuzzerInjectionPoint(9);
    v6 * v6;
FuzzerInjectionPoint(10);
    Math.random();
FuzzerInjectionPoint(11);
    const v9 = ++C2;
FuzzerInjectionPoint(12);
    v9 >>> v9;
FuzzerInjectionPoint(13);
    v9 / v9;
FuzzerInjectionPoint(14);
    Math.log2(v6);
FuzzerInjectionPoint(15);
    const v13 = Math.expm1();
FuzzerInjectionPoint(16);
    const v14 = v13 >>> v13;
FuzzerInjectionPoint(17);
    v14 < v14;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f3();
FuzzerInjectionPoint(20);
f3();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(22);
f3();