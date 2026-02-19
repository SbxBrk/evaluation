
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
    let v5 = ++C1;
FuzzerInjectionPoint(10);
    v5++;
FuzzerInjectionPoint(11);
    const v7 = !v5;
FuzzerInjectionPoint(12);
    !v7;
FuzzerInjectionPoint(13);
    const v9 = !v7;
FuzzerInjectionPoint(14);
    v9 - v9;
FuzzerInjectionPoint(15);
    return C1;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f4();
FuzzerInjectionPoint(18);
f4();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(20);
f4();