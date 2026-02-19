
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    [1.34385512559144e+308,0.3542602326917308,-2.220446049250313e-16,-1000000000.0,-1000000.0,NaN,-1.414092136432923e+307,-8.628707824734406,Infinity];
FuzzerInjectionPoint(3);
    for (const v4 in "object") {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    return a1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f0();
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
f0(f0);
FuzzerInjectionPoint(11);