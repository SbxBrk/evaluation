
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5, a6) {
FuzzerInjectionPoint(2);
    const v15 = {

        toString(a8, a9, a10, a11) {
FuzzerInjectionPoint(4);
            const v13 = {

                [Float32Array]: Float32Array,

                get e() {
FuzzerInjectionPoint(7);
                    Object.defineProperty("undefined", "h", { enumerable: true, get: f2 });
FuzzerInjectionPoint(8);
                    return a10;
FuzzerInjectionPoint(9);
                },

            };
FuzzerInjectionPoint(11);
            const v14 = { ...v13 };
FuzzerInjectionPoint(12);
            return a6;
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    return v15;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v16 = f2(f2, "undefined", "undefined", Float32Array);
FuzzerInjectionPoint(18);
try { v16.toString(f2, v16, v16, Float32Array, v16); } catch (e) {}