
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array(7);
FuzzerInjectionPoint(2);
const v3 = v2[6];
FuzzerInjectionPoint(3);
class C5 {

    constructor(a7, a8) {
FuzzerInjectionPoint(5);
        const v10 = new Date();
FuzzerInjectionPoint(6);
        Object.defineProperty(v10, "hour12", { configurable: true, value: v3 });
FuzzerInjectionPoint(7);
        v10.setUTCFullYear(9);
FuzzerInjectionPoint(8);
        return v10;
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
const v12 = new C5(9, 9);
FuzzerInjectionPoint(12);
v12.toLocaleString(C5, v12);