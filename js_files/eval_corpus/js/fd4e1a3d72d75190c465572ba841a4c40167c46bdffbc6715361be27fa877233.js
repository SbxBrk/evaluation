
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v2 = [-Infinity];
FuzzerInjectionPoint(3);
    const v3 = [1000000000000.0,1e-15,0.5357280469742216,-1.3840936418159483e+308,-1.0,1000000.0,0.6061434827716745,0.0,-677514.6215560352];
FuzzerInjectionPoint(4);
    switch (v3) {

        case a1:
FuzzerInjectionPoint(6);
            break;
FuzzerInjectionPoint(7);
        case v2:
FuzzerInjectionPoint(8);
            break;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return v3;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0(f0);
FuzzerInjectionPoint(13);
f0(f0);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();