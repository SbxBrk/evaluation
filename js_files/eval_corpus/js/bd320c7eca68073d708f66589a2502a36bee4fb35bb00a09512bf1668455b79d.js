
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new ArrayBuffer(ArrayBuffer);
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    class C3 {

    }
FuzzerInjectionPoint(5);
    return C3();
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Object.defineProperty(v1, "constructor", { enumerable: true, get: f2 });
FuzzerInjectionPoint(8);
try { v1.slice(v1, ArrayBuffer); } catch (e) {}