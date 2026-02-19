
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [9.755888885286828e+307,-925.2141345143987,945.4397517199668,-783277.0365393525,-0.0,1000.0,0.9012331989348492,0.7429921202441485,0.6380389292313801];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    v0 << ([536870912,4])[7];
FuzzerInjectionPoint(4);
    return f1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f1();
FuzzerInjectionPoint(7);
const v6 = f1();
FuzzerInjectionPoint(8);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(9);
v6();
FuzzerInjectionPoint(10);