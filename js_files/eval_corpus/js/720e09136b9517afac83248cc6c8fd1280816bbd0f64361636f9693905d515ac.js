
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = new ArrayBuffer(ArrayBuffer, ArrayBuffer);
FuzzerInjectionPoint(3);
    const v4 = new DataView(v2);
FuzzerInjectionPoint(4);
    try { v4.setInt16(); } catch (e) {}
FuzzerInjectionPoint(5);
    function f6() {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v7 = f6();
FuzzerInjectionPoint(8);
    function f8(a9, a10) {
FuzzerInjectionPoint(9);
        %OptimizeFunctionOnNextCall(v7);
FuzzerInjectionPoint(10);
        return v2;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    try { v4.getInt32(); } catch (e) {}
FuzzerInjectionPoint(13);
    return ArrayBuffer;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);