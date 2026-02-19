
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
    const v8 = Math.log(257);
FuzzerInjectionPoint(5);
    v8 >>> v8;
FuzzerInjectionPoint(6);
    const t5 = ({}).constructor;
FuzzerInjectionPoint(7);
    const v12 = t5(a6);
FuzzerInjectionPoint(8);
    v12.e = v12;
FuzzerInjectionPoint(9);
    v12.d = v12;
FuzzerInjectionPoint(10);
    v12.f = v12;
FuzzerInjectionPoint(11);
    v12.h = v12;
FuzzerInjectionPoint(12);
    return a6;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v13 = f3(BigUint64Array, C0, f3);
FuzzerInjectionPoint(15);
f3();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(17);
f3(BigUint64Array, f3, v13);