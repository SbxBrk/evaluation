
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /\p{General_Category=Decimal_Number}/giy;
FuzzerInjectionPoint(2);
const v1 = v0.unicode;
FuzzerInjectionPoint(3);
class C2 {

}
FuzzerInjectionPoint(5);
function f3() {
FuzzerInjectionPoint(6);
    return v0.exec(f3);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
C2.valueOf = f3;
FuzzerInjectionPoint(9);
function f5() {
FuzzerInjectionPoint(10);
    !(++C2) != v1;
FuzzerInjectionPoint(11);
    return f3;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f5();
FuzzerInjectionPoint(14);
f5();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(16);
f5();