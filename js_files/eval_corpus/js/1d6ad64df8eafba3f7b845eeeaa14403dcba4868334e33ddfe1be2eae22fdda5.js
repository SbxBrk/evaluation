
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-950.1959344584228,-1.0,1000000.0];
FuzzerInjectionPoint(2);
const v2 = new Map();
FuzzerInjectionPoint(3);
const v3 = v2.set(v2, v0);
FuzzerInjectionPoint(4);
const v4 = [-4096,6,977938630,35991,536870887];
FuzzerInjectionPoint(5);
v4[7] = v2;
FuzzerInjectionPoint(6);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(7);
    try {
FuzzerInjectionPoint(8);
        f5();
FuzzerInjectionPoint(9);
    } catch(e10) {
FuzzerInjectionPoint(10);
        const v11 = { [-2]: v4 };
FuzzerInjectionPoint(11);
        const v13 = d8.serializer;
FuzzerInjectionPoint(12);
        const t11 = v13.serialize;
FuzzerInjectionPoint(13);
        v13.deserialize(t11(v11));
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return v3;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f5(v2, v0, f5);
FuzzerInjectionPoint(18);