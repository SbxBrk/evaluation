
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [Map];
FuzzerInjectionPoint(2);
function f4(a5) {
FuzzerInjectionPoint(3);
    class C6 {

        g = v2;

    }
FuzzerInjectionPoint(6);
    const v7 = new C6();
FuzzerInjectionPoint(7);
    d8.serializer.serialize(v7);
FuzzerInjectionPoint(8);
    return d8;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
Int8Array[Symbol.toPrimitive] = f4;
FuzzerInjectionPoint(11);
const v14 = constructor();
FuzzerInjectionPoint(12);
v2.length = 249;
FuzzerInjectionPoint(13);
const v15 = v14.load;
FuzzerInjectionPoint(14);
try { v15(Int8Array); } catch (e) {}