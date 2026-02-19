
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    return 17723;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = new Map();
FuzzerInjectionPoint(5);
v4.set(17723, f1);
FuzzerInjectionPoint(6);
v4.set();
FuzzerInjectionPoint(7);
function f8(a9) {
FuzzerInjectionPoint(8);
    class C10 {

        g = v4;

    }
FuzzerInjectionPoint(11);
    const v11 = new C10();
FuzzerInjectionPoint(12);
    const v13 = d8.serializer;
FuzzerInjectionPoint(13);
    v13.serialize(v11);
FuzzerInjectionPoint(14);
    return v13;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v16 = Symbol.toPrimitive;
FuzzerInjectionPoint(17);
Int8Array[v16] = f8;
FuzzerInjectionPoint(18);
const v19 = constructor(v16, f1).load;
FuzzerInjectionPoint(19);
try { v19(Int8Array); } catch (e) {}