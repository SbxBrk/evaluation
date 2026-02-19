
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v2 = new Set();
FuzzerInjectionPoint(4);
const v3 = v2.add();
FuzzerInjectionPoint(5);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(6);
    try {
FuzzerInjectionPoint(7);
        f4(C0, v2, Set);
FuzzerInjectionPoint(8);
    } catch(e9) {
FuzzerInjectionPoint(9);
        const v10 = { [-2]: v2 };
FuzzerInjectionPoint(10);
        const v12 = d8.serializer;
FuzzerInjectionPoint(11);
        const t10 = v12.serialize;
FuzzerInjectionPoint(12);
        v12.deserialize(t10(v10));
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return a5;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f4(v3, C0, C0);