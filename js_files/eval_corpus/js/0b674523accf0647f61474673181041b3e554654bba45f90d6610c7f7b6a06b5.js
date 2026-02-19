
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2,65536,-712549247,-9007199254740990];
FuzzerInjectionPoint(2);
const v2 = [-26551,-26551,v0];
FuzzerInjectionPoint(3);
class C3 {

}
FuzzerInjectionPoint(5);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(6);
    try {
FuzzerInjectionPoint(7);
        f4(f4, v0, -26551);
FuzzerInjectionPoint(8);
    } catch(e9) {
FuzzerInjectionPoint(9);
        const v10 = { ...v2 };
FuzzerInjectionPoint(10);
        const v12 = d8.serializer;
FuzzerInjectionPoint(11);
        const t10 = v12.serialize;
FuzzerInjectionPoint(12);
        v12.deserialize(t10(v10));
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return -26551;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f4(C3, -26551, v2);