
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return -6;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C2 {

}
FuzzerInjectionPoint(6);
C2[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(7);
function f5() {
FuzzerInjectionPoint(8);
    let v6 = ++C2;
FuzzerInjectionPoint(9);
    v6--;
FuzzerInjectionPoint(10);
    const v9 = !(!v6);
FuzzerInjectionPoint(11);
    v9 && v9;
FuzzerInjectionPoint(12);
    return f1;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f5();
FuzzerInjectionPoint(15);
f5();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(17);
f5();