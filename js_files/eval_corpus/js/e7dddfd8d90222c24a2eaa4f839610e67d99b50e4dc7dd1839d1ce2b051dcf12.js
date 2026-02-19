
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return a1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Int16Array.constructor = f0;
FuzzerInjectionPoint(5);
function F4(a6, a7, a8) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f9(a10, a11, a12) {
FuzzerInjectionPoint(9);
    F4 = f9;
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v13 = f9();
FuzzerInjectionPoint(13);
const v14 = f9();
FuzzerInjectionPoint(14);
class C16 extends Int16Array.constructor {

}
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f9);
FuzzerInjectionPoint(17);
f9(Int16Array, v13, v14);