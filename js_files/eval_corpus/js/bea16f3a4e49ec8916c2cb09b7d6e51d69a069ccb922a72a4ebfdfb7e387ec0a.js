
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(Float64Array, Int32Array, Int32Array);
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    const v5 = {};
FuzzerInjectionPoint(4);
    const v6 = v2.byteLength;
FuzzerInjectionPoint(5);
    function F7(a9, a10, a11, a12) {
FuzzerInjectionPoint(6);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
        this.constructor;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    new F7(a4, v5, v5, a4);
FuzzerInjectionPoint(10);
    new Int32Array(v5, v5, v6);
FuzzerInjectionPoint(11);
    return f3;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f3(Float64Array);
FuzzerInjectionPoint(14);
f3(v2);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(16);
f3();
FuzzerInjectionPoint(17);