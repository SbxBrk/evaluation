
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Map();
FuzzerInjectionPoint(2);
try { v3.set(-12, -536870912); } catch (e) {}
FuzzerInjectionPoint(3);
const v5 = [-4096,6,977938630,35991,536870887];
FuzzerInjectionPoint(4);
v5[7] = v3;
FuzzerInjectionPoint(5);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(6);
    try {
FuzzerInjectionPoint(7);
        f6(-536870912, a7, -536870912);
FuzzerInjectionPoint(8);
    } catch(e11) {
FuzzerInjectionPoint(9);
        const v12 = { [-2]: v5 };
FuzzerInjectionPoint(10);
        const v14 = d8.serializer;
FuzzerInjectionPoint(11);
        const t10 = v14.serialize;
FuzzerInjectionPoint(12);
        v14.deserialize(t10(v12));
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return -536870912;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f6(f6, Map, -12);
FuzzerInjectionPoint(17);