
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    [587676430] = -3.9541244446120016;

}
FuzzerInjectionPoint(4);
function f4(a5) {
FuzzerInjectionPoint(5);
    new C2();
FuzzerInjectionPoint(6);
    return Math.imul(++Uint16Array, Uint16Array);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f4(Uint16Array);
FuzzerInjectionPoint(9);
f4();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(11);
f4();