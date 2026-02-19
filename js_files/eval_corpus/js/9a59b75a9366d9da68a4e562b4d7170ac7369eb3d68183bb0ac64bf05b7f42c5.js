
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function F2(a4) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v6 = new Uint8ClampedArray();
FuzzerInjectionPoint(6);
    const v7 = new Float32Array(F2, ...v6);
FuzzerInjectionPoint(7);
    v7.lastIndexOf();
FuzzerInjectionPoint(8);
    v7[0] = v7;
FuzzerInjectionPoint(9);
    return v6;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);