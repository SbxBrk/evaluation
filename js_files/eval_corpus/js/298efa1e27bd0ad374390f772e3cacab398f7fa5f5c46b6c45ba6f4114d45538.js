
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f5(a6, a7) {
FuzzerInjectionPoint(3);
        const v8 = a7 / a7;
FuzzerInjectionPoint(4);
        v8.prototype;
FuzzerInjectionPoint(5);
        return v8;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v10 = new f5(f0, a2);
FuzzerInjectionPoint(8);
    v10.constructor(v10, -14335n).__lookupSetter__;
FuzzerInjectionPoint(9);
    return a3;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0(f0, f0, f0);
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);