
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = new WeakMap();
FuzzerInjectionPoint(3);
    class C5 {

        constructor(a7, a8) {
FuzzerInjectionPoint(5);
            const v10 = v4.set(v4).set(this);
FuzzerInjectionPoint(6);
            v10.delete(v10);
FuzzerInjectionPoint(7);
        }

    }
FuzzerInjectionPoint(9);
    const v12 = new C5(WeakMap, v4);
FuzzerInjectionPoint(10);
    const v13 = v12.constructor;
FuzzerInjectionPoint(11);
    new v13(f0, WeakMap, v13);
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v17 = new Uint8Array(255);
FuzzerInjectionPoint(14);
v17.find(f0);