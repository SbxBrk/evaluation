
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2() {
FuzzerInjectionPoint(5);
    return F0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v3 = [4294967296,-9007199254740991,-103731848];
FuzzerInjectionPoint(8);
v3[7] = v3;
FuzzerInjectionPoint(9);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(10);
    return v3.filter(f2);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f4(f2, f2, F0);
FuzzerInjectionPoint(13);
f4(f2, f2, f2);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(15);
f4();
FuzzerInjectionPoint(16);