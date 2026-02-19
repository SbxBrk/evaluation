
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = new ArrayBuffer(ArrayBuffer);
FuzzerInjectionPoint(3);
    const v4 = new DataView(v2);
FuzzerInjectionPoint(4);
    try { v4.setInt16(v4, DataView); } catch (e) {}
FuzzerInjectionPoint(5);
    function f6() {
FuzzerInjectionPoint(6);
        function f7() {
FuzzerInjectionPoint(7);
            return f7;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        return f0;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    const v8 = f6();
FuzzerInjectionPoint(12);
    function f9(a10, a11) {
FuzzerInjectionPoint(13);
        %OptimizeFunctionOnNextCall(v8);
FuzzerInjectionPoint(14);
        return ArrayBuffer;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    try { v4.getInt32(); } catch (e) {}
FuzzerInjectionPoint(17);
    return f0;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(22);
f0();
FuzzerInjectionPoint(23);