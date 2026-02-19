
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(117);
FuzzerInjectionPoint(2);
const v7 = new Float64Array(10);
FuzzerInjectionPoint(3);
function f8(a9, a10, a11) {
FuzzerInjectionPoint(4);
    function F12(a14, a15, a16, a17) {
FuzzerInjectionPoint(5);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
        a16[7] = a16;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v18 = new F12(10, a10, v7);
FuzzerInjectionPoint(9);
    const v19 = new F12(233, v7, BigUint64Array);
FuzzerInjectionPoint(10);
    const t9 = v19.constructor;
FuzzerInjectionPoint(11);
    new t9(a11, v18, v2);
FuzzerInjectionPoint(12);
    return f8;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f8(Float64Array, f8(), v7);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(16);
f8();
FuzzerInjectionPoint(17);