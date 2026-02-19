
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f27(a28, a29, a30, a31) {
FuzzerInjectionPoint(2);
    const v46 = {

        toString(a33, a34, a35, a36) {
FuzzerInjectionPoint(4);
            const v42 = {

                get e() {
FuzzerInjectionPoint(6);
                    Object.defineProperty("undefined", "h", { enumerable: true, get: f27 });
FuzzerInjectionPoint(7);
                    return -1024n;
FuzzerInjectionPoint(8);
                },

            };
FuzzerInjectionPoint(10);
            const v45 = { ...v42 };
FuzzerInjectionPoint(11);
            return a28;
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    return v46;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v47 = f27(1849, "d", "d", Float32Array);
FuzzerInjectionPoint(17);
try { v47.toString(); } catch (e) {}