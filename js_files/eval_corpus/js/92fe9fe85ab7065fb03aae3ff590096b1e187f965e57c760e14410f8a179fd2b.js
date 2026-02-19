
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Map();
FuzzerInjectionPoint(2);
const v3 = v2.set(17723);
FuzzerInjectionPoint(3);
v2.set().delete(17723);
FuzzerInjectionPoint(4);
function f7(a8) {
FuzzerInjectionPoint(5);
    class C9 {

        g = v2;

    }
FuzzerInjectionPoint(8);
    const v10 = new C9();
FuzzerInjectionPoint(9);
    const v12 = d8.serializer;
FuzzerInjectionPoint(10);
    v12.serialize(v10);
FuzzerInjectionPoint(11);
    return v12;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
Int8Array[Symbol.toPrimitive] = f7;
FuzzerInjectionPoint(14);
const v18 = constructor(v3).load;
FuzzerInjectionPoint(15);
try { v18(Int8Array); } catch (e) {}