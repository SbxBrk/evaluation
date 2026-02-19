
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
        function f3() {
FuzzerInjectionPoint(4);
            async function f5(a6, a7, a8) {
FuzzerInjectionPoint(5);
                await Set;
FuzzerInjectionPoint(6);
                return f5;
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
            f5(f5, f0, f5);
FuzzerInjectionPoint(9);
            return Uint8ClampedArray;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        Uint8ClampedArray[Symbol.iterator] = f3;
FuzzerInjectionPoint(12);
        try { new BigInt64Array(Uint8ClampedArray); } catch (e) {}
FuzzerInjectionPoint(13);
        gc({});
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return f0;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);