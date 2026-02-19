
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function* f0(a1, a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = [-1000000.0,-892.008044155704,0.5268205679540252,0.8181032004467159,854.2557257679302,-2.220446049250313e-16,1.0,-485.23640700516717,Infinity];
FuzzerInjectionPoint(3);
    v5.reduce(f0, v5);
FuzzerInjectionPoint(4);
    return f0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v7 = f0(f0, f0, f0, f0);
FuzzerInjectionPoint(7);
let v8;
FuzzerInjectionPoint(8);
try { v8 = v7.next(); } catch (e) {}
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
f0(f0, v8, v8, v8);
FuzzerInjectionPoint(11);