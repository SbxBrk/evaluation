
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5, a6) {
FuzzerInjectionPoint(2);
    const v15 = {

        toString(a8, a9, a10, a11) {
FuzzerInjectionPoint(4);
            const v13 = {

                get e() {
FuzzerInjectionPoint(6);
                    Object.defineProperty("undefined", "h", { enumerable: true, get: f2 });
FuzzerInjectionPoint(7);
                    return 3831;
FuzzerInjectionPoint(8);
                },

            };
FuzzerInjectionPoint(10);
            const v14 = { c: 3831, ...v13 };
FuzzerInjectionPoint(11);
            return a6;
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    return v15;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v16 = f2();
FuzzerInjectionPoint(17);
try { v16.toString(f2); } catch (e) {}