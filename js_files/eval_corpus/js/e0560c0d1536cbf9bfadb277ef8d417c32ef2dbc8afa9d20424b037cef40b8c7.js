
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(4);
    try {
FuzzerInjectionPoint(5);
        function f5(a6, a7) {
FuzzerInjectionPoint(6);
            [{ 1073741825: -1.6992212676582271e+308 }];
FuzzerInjectionPoint(7);
            return f5;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        f5(a3, C0);
FuzzerInjectionPoint(10);
        C0.m(f5, a3, f5);
FuzzerInjectionPoint(11);
    } catch(e13) {
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return a4;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(18);
f1();