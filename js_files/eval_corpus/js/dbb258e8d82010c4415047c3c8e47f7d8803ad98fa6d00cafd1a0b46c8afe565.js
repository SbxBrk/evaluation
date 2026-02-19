
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int8Array(Int8Array, Int8Array, Int8Array);
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    const v7 = [-4294967297,1073741823,550872893,1,-10];
FuzzerInjectionPoint(4);
    const v8 = [Uint32Array];
FuzzerInjectionPoint(5);
    function F9(a11, a12, a13, a14) {
FuzzerInjectionPoint(6);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
        a11.includes();
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    new F9(v8);
FuzzerInjectionPoint(10);
    const v17 = new F9(v7);
FuzzerInjectionPoint(11);
    const t10 = v17.constructor;
FuzzerInjectionPoint(12);
    new t10(v1);
FuzzerInjectionPoint(13);
    return Uint32Array;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f3(f3(), f3, Uint32Array);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(17);
f3();
FuzzerInjectionPoint(18);