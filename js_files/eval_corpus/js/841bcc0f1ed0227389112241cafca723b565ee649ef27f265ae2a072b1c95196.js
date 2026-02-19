
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
let v1 = 62533;
FuzzerInjectionPoint(5);
v1--;
FuzzerInjectionPoint(6);
class C4 extends f0 {

    [v1] = "-26698";

}
FuzzerInjectionPoint(9);
const t8 = C4.constructor;
FuzzerInjectionPoint(10);
const v6 = t8(C4);
FuzzerInjectionPoint(11);
function f7() {
FuzzerInjectionPoint(12);
    v6();
FuzzerInjectionPoint(13);
    return f7;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f7();
FuzzerInjectionPoint(16);
f7();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(18);
f7();