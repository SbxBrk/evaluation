
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    ["h"] = 911581759;

}
FuzzerInjectionPoint(4);
const v3 = new C2();
FuzzerInjectionPoint(5);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(6);
    try {
FuzzerInjectionPoint(7);
        f4("h", v3, a7);
FuzzerInjectionPoint(8);
    } catch(e9) {
FuzzerInjectionPoint(9);
        const v10 = { b: v3 };
FuzzerInjectionPoint(10);
        const v12 = d8.serializer;
FuzzerInjectionPoint(11);
        const t10 = v12.serialize;
FuzzerInjectionPoint(12);
        v12.deserialize(t10(v10));
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return f4;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f4();