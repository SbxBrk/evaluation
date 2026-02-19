
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = [-24747,-12,-9007199254740991,29035,-128,3,-1560485267,1000,257];
FuzzerInjectionPoint(5);
function f3() {
FuzzerInjectionPoint(6);
    return v2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(9);
    a6.constructor;
FuzzerInjectionPoint(10);
    a7 in a6;
FuzzerInjectionPoint(11);
    try {
FuzzerInjectionPoint(12);
        v2.every(f4);
FuzzerInjectionPoint(13);
    } catch(e11) {
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return a5;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f4(F0, F0);
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(19);
f4(f3, f3);
FuzzerInjectionPoint(20);