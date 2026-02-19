
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [-Infinity];
FuzzerInjectionPoint(3);
    const v2 = [1000.0,4.0,1e-15,2.220446049250313e-16,0.0];
FuzzerInjectionPoint(4);
    switch (v1) {

        case v2:
FuzzerInjectionPoint(6);
            break;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return v2;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(13);
f0();