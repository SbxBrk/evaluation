
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Set();
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        f3();
FuzzerInjectionPoint(5);
    } catch(e8) {
FuzzerInjectionPoint(6);
        const v9 = {

            [-2]: v2,

            [Set]: a4,

            [a6]: a4,

            f: e8,

            2: 10,

        };
FuzzerInjectionPoint(13);
        const t12 = d8.serializer.serialize;
FuzzerInjectionPoint(14);
        t12(v9);
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    return a4;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f3(v2, v2, f3);