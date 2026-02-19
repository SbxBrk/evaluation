
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Map();
FuzzerInjectionPoint(2);
const v2 = [-4096,6,977938630,35991,536870887];
FuzzerInjectionPoint(3);
v2[7] = v1;
FuzzerInjectionPoint(4);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(5);
    try {
FuzzerInjectionPoint(6);
        f3();
FuzzerInjectionPoint(7);
    } catch(e8) {
FuzzerInjectionPoint(8);
        const v9 = { [-2]: v2 };
FuzzerInjectionPoint(9);
        const v11 = d8.serializer;
FuzzerInjectionPoint(10);
        const t9 = v11.serialize;
FuzzerInjectionPoint(11);
        v11.deserialize(t9(v9));
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return a6;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f3();
FuzzerInjectionPoint(16);