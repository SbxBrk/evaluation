
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-4096,6,977938630,35991,536870887];
FuzzerInjectionPoint(2);
v1[7] = -9007199254740992;
FuzzerInjectionPoint(3);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
    try {
FuzzerInjectionPoint(5);
        f2();
FuzzerInjectionPoint(6);
    } catch(e7) {
FuzzerInjectionPoint(7);
        const v8 = { [-2]: v1 };
FuzzerInjectionPoint(8);
        const v10 = d8.serializer;
FuzzerInjectionPoint(9);
        const t8 = v10.serialize;
FuzzerInjectionPoint(10);
        v10.deserialize(t8(v8));
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return a3;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);
class C16 extends Set {

}