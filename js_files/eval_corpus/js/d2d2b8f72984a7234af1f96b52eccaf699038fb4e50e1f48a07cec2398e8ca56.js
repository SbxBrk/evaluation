
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        f2();
FuzzerInjectionPoint(5);
    } catch(e7) {
FuzzerInjectionPoint(6);
        const v8 = { [-2]: v1 };
FuzzerInjectionPoint(7);
        const v10 = d8.serializer;
FuzzerInjectionPoint(8);
        const t7 = v10.serialize;
FuzzerInjectionPoint(9);
        v10.deserialize(t7(v8));
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return v1;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f2(f2, Set, v1);
FuzzerInjectionPoint(14);