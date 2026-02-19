
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function* f1(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    const v6 = [1.4038550013035405e+308,7.236305016508851,-0.0,2.0,NaN,-6.36885700821764e+305,-1.7976931348623157e+308,0.37335000346514424,153.56219754842482];
FuzzerInjectionPoint(3);
    yield* v6;
FuzzerInjectionPoint(4);
    yield 8.862371043647107e+307;
FuzzerInjectionPoint(5);
    return v6;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);