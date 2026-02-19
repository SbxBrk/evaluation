
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
%VerifyType(buffer);
FuzzerInjectionPoint(2);
g = Int32Array;
FuzzerInjectionPoint(3);
class C3 {

}
FuzzerInjectionPoint(5);
C3.length = C3;
FuzzerInjectionPoint(6);
C3.name = C3;
FuzzerInjectionPoint(7);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(8);
    const v9 = ({}).isPrototypeOf();
FuzzerInjectionPoint(9);
    const v10 = !v9;
FuzzerInjectionPoint(10);
    v10 || v10;
FuzzerInjectionPoint(11);
    const v12 = !v9;
FuzzerInjectionPoint(12);
    v12 || v12;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f4();
FuzzerInjectionPoint(15);
f4();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(17);
f4();