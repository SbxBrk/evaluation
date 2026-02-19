
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C1 extends f0 {

}
FuzzerInjectionPoint(6);
function f2() {
FuzzerInjectionPoint(7);
    f0.prototype &= 14;
FuzzerInjectionPoint(8);
    return f0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
function f4() {
FuzzerInjectionPoint(11);
    return f4;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
function f5() {
FuzzerInjectionPoint(14);
    f4.constructor = f2;
FuzzerInjectionPoint(15);
    const v6 = f4.constructor;
FuzzerInjectionPoint(16);
    v6(v6, C1);
FuzzerInjectionPoint(17);
    return f4;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f5();
FuzzerInjectionPoint(20);
f5();
FuzzerInjectionPoint(21);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(22);
f5();