
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [16];
FuzzerInjectionPoint(2);
v1[16] = 2263;
FuzzerInjectionPoint(3);
class C2 {

}
FuzzerInjectionPoint(5);
function f3(a4, a5) {
FuzzerInjectionPoint(6);
    a4[16] = a5;
FuzzerInjectionPoint(7);
    return a4;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f3(C2);
FuzzerInjectionPoint(10);
class C7 {

    constructor(a9, a10) {
FuzzerInjectionPoint(12);
        f3(v1);
FuzzerInjectionPoint(13);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(14);
        f3(this);
FuzzerInjectionPoint(15);
    }

}
FuzzerInjectionPoint(17);
new C7();