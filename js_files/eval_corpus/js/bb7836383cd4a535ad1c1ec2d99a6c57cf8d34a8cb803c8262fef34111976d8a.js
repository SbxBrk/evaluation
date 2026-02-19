
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1000,1000,-10604,16600,857384995,9,-1,-8,65535];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        f1(v0, f1, v0);
FuzzerInjectionPoint(5);
    } catch(e6) {
FuzzerInjectionPoint(6);
        const v7 = { [-2]: v0 };
FuzzerInjectionPoint(7);
        const v9 = d8.serializer;
FuzzerInjectionPoint(8);
        const t7 = v9.serialize;
FuzzerInjectionPoint(9);
        v9.deserialize(t7(v7));
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return a2;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);