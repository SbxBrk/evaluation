
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return 9.802184381378556;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C2 {

}
FuzzerInjectionPoint(6);
class C3 extends C2 {

}
FuzzerInjectionPoint(8);
C3.forEach = f1;
FuzzerInjectionPoint(9);
let v4;
FuzzerInjectionPoint(10);
try { v4 = C3.forEach(); } catch (e) {}
FuzzerInjectionPoint(11);
function f5() {
FuzzerInjectionPoint(12);
    function f6(a7) {
FuzzerInjectionPoint(13);
        a7 !== v4;
FuzzerInjectionPoint(14);
        return f6;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    f6(f1);
FuzzerInjectionPoint(17);
    return f1;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f5();
FuzzerInjectionPoint(20);
f5();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(22);
f5();