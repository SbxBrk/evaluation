
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1429948797,-12965583,-1765297828,-1105113881,127];
FuzzerInjectionPoint(2);
const v1 = [-256,1166923293,-16,12761,-9840,1073741824];
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    a4.d = a4;
FuzzerInjectionPoint(5);
    return f2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2(v1, v0);
FuzzerInjectionPoint(8);
function f6() {
FuzzerInjectionPoint(9);
    v0.push(f2);
FuzzerInjectionPoint(10);
    function f8() {
FuzzerInjectionPoint(11);
        return f8;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return f8;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f6();
FuzzerInjectionPoint(16);
f6();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(18);
f6();
FuzzerInjectionPoint(19);