
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v8 = {

        n(a5, a6, a7) {
FuzzerInjectionPoint(4);
            Object.defineProperty(a7, "toString", { enumerable: true, value: f1 });

            return this;
FuzzerInjectionPoint(6);
        },

    };
FuzzerInjectionPoint(8);
    return v8;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
Object.defineProperty(f1, "toString", { writable: true, value: Symbol });
FuzzerInjectionPoint(11);
const v10 = f1();
FuzzerInjectionPoint(12);
try { v10.n(f1, "5", f1); } catch (e) {}