
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    (C0 + f1).charCodeAt();
FuzzerInjectionPoint(5);
    const v5 = 268435439 % 268435439;
FuzzerInjectionPoint(6);
    const v6 = v5 ^ v5;
FuzzerInjectionPoint(7);
    const v7 = {};
FuzzerInjectionPoint(8);
    const t7 = {};
FuzzerInjectionPoint(9);
    t7.d = v6;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v9 = new f1();
FuzzerInjectionPoint(12);
v9.constructor();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(14);
f1();