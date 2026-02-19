
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /(\2)(\1)/msiy;
FuzzerInjectionPoint(2);
class C1 {

    [v0] = v0;

}
FuzzerInjectionPoint(5);
const v2 = new C1();
FuzzerInjectionPoint(6);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(7);
    try {
FuzzerInjectionPoint(8);
        f3(v0, C1, C1);
FuzzerInjectionPoint(9);
    } catch(e8) {
FuzzerInjectionPoint(10);
        const v9 = { b: v2 };
FuzzerInjectionPoint(11);
        const v11 = d8.serializer;
FuzzerInjectionPoint(12);
        const t11 = v11.serialize;
FuzzerInjectionPoint(13);
        v11.deserialize(t11(v9));
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return v0;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f3(v2, C1, C1);