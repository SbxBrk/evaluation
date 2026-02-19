
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([]).keys();
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    class C5 {

        g = v1;

    }
FuzzerInjectionPoint(6);
    const v6 = new C5();
FuzzerInjectionPoint(7);
    d8.serializer.serialize(v6);
FuzzerInjectionPoint(8);
    return Int8Array;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
Int8Array[Symbol.toPrimitive] = f3;
FuzzerInjectionPoint(11);
const v14 = constructor().load;
FuzzerInjectionPoint(12);
try { v14(Int8Array); } catch (e) {}