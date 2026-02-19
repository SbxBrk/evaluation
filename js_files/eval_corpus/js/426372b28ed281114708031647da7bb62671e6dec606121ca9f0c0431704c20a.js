
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    toString(a3) {
FuzzerInjectionPoint(3);
        ArrayBuffer[this] = ArrayBuffer;
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
const v5 = new C1();
FuzzerInjectionPoint(7);
const t6 = v5.constructor;
FuzzerInjectionPoint(8);
const v7 = new t6();
FuzzerInjectionPoint(9);
const v10 = new Uint8ClampedArray(245);
FuzzerInjectionPoint(10);
try { v10.includes("push", v7); } catch (e) {}