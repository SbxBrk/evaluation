
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
gc();
FuzzerInjectionPoint(2);
Uint8Array.toString = Array;
FuzzerInjectionPoint(3);
function F5(a7, a8) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
class C9 extends F5 {

}
FuzzerInjectionPoint(8);
function f10(a11) {
FuzzerInjectionPoint(9);
    Array(122).concat();
FuzzerInjectionPoint(10);
    a11.toString = Array;
FuzzerInjectionPoint(11);
    a11.toString();
FuzzerInjectionPoint(12);
    return 1024;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f10.toString = Array;
FuzzerInjectionPoint(15);
f10(Uint8Array);
FuzzerInjectionPoint(16);
f10(f10);
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f10);
FuzzerInjectionPoint(18);
f10(1024);