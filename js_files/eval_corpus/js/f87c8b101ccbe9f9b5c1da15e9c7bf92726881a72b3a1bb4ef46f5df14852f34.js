
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /\p{General_Category=Decimal_Number}/giy;
FuzzerInjectionPoint(2);
class C1 {

}
FuzzerInjectionPoint(4);
function f2() {
FuzzerInjectionPoint(5);
    return v0.exec();
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
C1.valueOf = f2;
FuzzerInjectionPoint(8);
function f4() {
FuzzerInjectionPoint(9);
    const v7 = !(!(++C1));
FuzzerInjectionPoint(10);
    v7 && v7;
FuzzerInjectionPoint(11);
    return C1;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f4();
FuzzerInjectionPoint(14);
f4();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(16);
f4();