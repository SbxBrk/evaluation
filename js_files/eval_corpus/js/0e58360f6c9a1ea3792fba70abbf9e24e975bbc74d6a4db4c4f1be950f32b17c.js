
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 2068307481;
FuzzerInjectionPoint(2);
const v3 = new Int16Array(3821);
FuzzerInjectionPoint(3);
class C7 extends /8s/mvsgi.constructor {

}
FuzzerInjectionPoint(5);
function f8(a9) {
FuzzerInjectionPoint(6);
    try {
FuzzerInjectionPoint(7);
        v3[128] = C7.h;
FuzzerInjectionPoint(8);
    } catch(e11) {
FuzzerInjectionPoint(9);
        v0 *= 1;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return 3821;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f8();
FuzzerInjectionPoint(14);
f8();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(16);
f8();