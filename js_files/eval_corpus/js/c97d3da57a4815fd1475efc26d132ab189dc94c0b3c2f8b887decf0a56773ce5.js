
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = new Int16Array(7);
FuzzerInjectionPoint(3);
    const v4 = v3[6];
FuzzerInjectionPoint(4);
    class C5 {

        constructor(a7, a8) {
FuzzerInjectionPoint(6);
            const v10 = new Date();
FuzzerInjectionPoint(7);
            Object.defineProperty(v10, "hour12", { configurable: true, value: v4 });
FuzzerInjectionPoint(8);
            return v10;
FuzzerInjectionPoint(9);
        }

    }
FuzzerInjectionPoint(11);
    const v11 = new C5(f0, Int16Array);
FuzzerInjectionPoint(12);
    v11.toLocaleString(C5, v11);
FuzzerInjectionPoint(13);
    return Int16Array;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();