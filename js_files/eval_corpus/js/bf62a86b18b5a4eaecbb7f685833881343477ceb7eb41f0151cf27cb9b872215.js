
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v2 = {};
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        v2.o(v2, f0, a1);
FuzzerInjectionPoint(5);
    } catch(e4) {
FuzzerInjectionPoint(6);
        function f5(a6, a7) {
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        const v8 = new f5(f0, e4);
FuzzerInjectionPoint(9);
        v8.constructor();
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
f0(f0);
FuzzerInjectionPoint(17);