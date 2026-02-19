
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = [0.2577902317551829,1000000000000.0,-0.0];
FuzzerInjectionPoint(3);
    function F5(a7, a8, a9) {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
        const v10 = a7.toString();
FuzzerInjectionPoint(6);
        const v11 = v10.startsWith(v10);
FuzzerInjectionPoint(7);
        switch (a1) {

            case v11:
FuzzerInjectionPoint(9);
                break;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    new F5(v4);
FuzzerInjectionPoint(13);
    return a2;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0(f0(f0, f0, f0), f0, f0);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(17);
f0();