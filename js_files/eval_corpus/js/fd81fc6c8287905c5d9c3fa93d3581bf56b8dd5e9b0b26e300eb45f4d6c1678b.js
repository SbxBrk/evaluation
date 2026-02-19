
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint8ClampedArray(Uint8ClampedArray, Uint8ClampedArray, Uint8ClampedArray);
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
        function f7(a8, a9, a10) {
FuzzerInjectionPoint(5);
            let v11 = 0;
FuzzerInjectionPoint(6);
            while (v11 < 1) {
FuzzerInjectionPoint(7);
                const v14 = delete v1?.byteOffset;
FuzzerInjectionPoint(8);
                try { v14(); } catch (e) {}
FuzzerInjectionPoint(9);
                v11++;
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        f7(f2, a6, f2);
FuzzerInjectionPoint(13);
        return f3;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(16);
    return f3(f2, Uint8ClampedArray, f3);
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f2();
FuzzerInjectionPoint(19);
f2();
FuzzerInjectionPoint(20);