
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v2 = [-Infinity];
FuzzerInjectionPoint(3);
    switch ([1000000000000.0,1e-15,0.5357280469742216,-1.3840936418159483e+308,-1.0,1000000.0,0.6061434827716745,0.0,-677514.6215560352]) {

        case a1:
FuzzerInjectionPoint(5);
            break;
FuzzerInjectionPoint(6);
        case v2:
FuzzerInjectionPoint(7);
            break;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return v2;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v4 = f0();
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0(v4);