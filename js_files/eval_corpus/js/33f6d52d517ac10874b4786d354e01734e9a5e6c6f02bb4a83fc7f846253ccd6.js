
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    let v6;
FuzzerInjectionPoint(3);
    try { v6 = Uint8Array(); } catch (e) {}
FuzzerInjectionPoint(4);
    try { Math.expm1(Uint8ClampedArray); } catch (e) {}
FuzzerInjectionPoint(5);
    function f9(a10, a11, a12) {
FuzzerInjectionPoint(6);
        a10.g = v6;
FuzzerInjectionPoint(7);
        const v14 = new Int32Array();
FuzzerInjectionPoint(8);
        v14.byteOffset;
FuzzerInjectionPoint(9);
        return v6;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f9(f9);
FuzzerInjectionPoint(12);
    return Math;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v17 = f2(Uint8ClampedArray, Uint8Array, Uint8ClampedArray);
FuzzerInjectionPoint(15);
f2(v17, Uint8ClampedArray, v17);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(17);
f2();
FuzzerInjectionPoint(18);