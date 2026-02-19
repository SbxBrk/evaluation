
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const t1 = [3.0,320.71244416859736,-1000000000000.0,1.7976931348623157e+308,2.2250738585072014e-308,Infinity,-5.0];
FuzzerInjectionPoint(3);
    t1[2] >>>= 9.295717506608355;
FuzzerInjectionPoint(4);
    return f1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f1();
FuzzerInjectionPoint(7);
f1(9.295717506608355);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(9);
f1(f1);
FuzzerInjectionPoint(10);