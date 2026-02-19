
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = [4.0,Infinity,2.2250738585072014e-308,Infinity,-193.6228863757501,-556758.891650933,-1000000.0,1e-15,0.16864626655985604,-1.0];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    -v0;
FuzzerInjectionPoint(4);
    return ++v0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f1();
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);