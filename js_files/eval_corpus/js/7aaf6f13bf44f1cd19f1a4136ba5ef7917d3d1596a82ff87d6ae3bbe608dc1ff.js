
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v10 = {

        m(a5, a6) {
FuzzerInjectionPoint(4);
            try {
FuzzerInjectionPoint(5);
                super.o();
FuzzerInjectionPoint(6);
            } catch(e8) {
FuzzerInjectionPoint(7);
                e8.stack;
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
            return a2;
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    return v10.m();
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
Object.defineProperty(WeakSet, Symbol.toPrimitive, { writable: true, enumerable: true, value: f0 });
FuzzerInjectionPoint(15);
const v16 = new ArrayBuffer();
FuzzerInjectionPoint(16);
const v18 = new DataView(v16);
FuzzerInjectionPoint(17);
try { v18.getFloat16(WeakSet); } catch (e) {}