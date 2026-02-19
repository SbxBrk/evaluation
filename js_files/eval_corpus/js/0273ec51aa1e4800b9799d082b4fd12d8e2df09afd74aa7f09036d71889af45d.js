
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1e-15,-1.1331020797268534e+308];
FuzzerInjectionPoint(2);
const v2 = undefined >>> undefined;
FuzzerInjectionPoint(3);
class C3 {

}
FuzzerInjectionPoint(5);
function f4(a5, a6) {
FuzzerInjectionPoint(6);
    a5[16] = v2;
FuzzerInjectionPoint(7);
    a5[16] = a5;
FuzzerInjectionPoint(8);
    return a5;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f4(C3);
FuzzerInjectionPoint(11);
function f8() {
FuzzerInjectionPoint(12);
    return f4(v0);
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f8.prototype.constructor(v2);
FuzzerInjectionPoint(15);
f8();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(17);
f8();