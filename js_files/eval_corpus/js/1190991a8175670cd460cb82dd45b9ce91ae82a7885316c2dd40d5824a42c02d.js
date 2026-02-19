
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [255,255,255,255,255];
FuzzerInjectionPoint(2);
let v2 = -1242605751;
FuzzerInjectionPoint(3);
const v3 = v2++;
FuzzerInjectionPoint(4);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(5);
    const v10 = [-9.281820383163979,-844.3088521549797,2.0,-2.220446049250313e-16,0.6395567114098742];
FuzzerInjectionPoint(6);
    a7 >= 129;
FuzzerInjectionPoint(7);
    const v12 = v2 % v10;
FuzzerInjectionPoint(8);
    v1[1687] &&= 255;
FuzzerInjectionPoint(9);
    return v12;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f6(v3, v2, f6);
FuzzerInjectionPoint(12);
f6();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(14);
f6(1687, f6, 1687);
FuzzerInjectionPoint(15);