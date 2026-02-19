
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v1 = [24679,-904628645,-1073741824,256,12,-9,-3,127,2];
FuzzerInjectionPoint(5);
let v2;
FuzzerInjectionPoint(6);
try { v2 = v1.every(f0); } catch (e) {}
FuzzerInjectionPoint(7);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(8);
    const t7 = 13;
FuzzerInjectionPoint(9);
    t7.b = (4.0 / (v2 & a5)) << a5;
FuzzerInjectionPoint(10);
    return v2;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f4(f4(), f4, v2);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(14);
f4();
FuzzerInjectionPoint(15);