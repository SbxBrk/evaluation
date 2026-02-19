
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Map();
FuzzerInjectionPoint(2);
const v2 = [v1,v1,Map];
FuzzerInjectionPoint(3);
function f4(a5) {
FuzzerInjectionPoint(4);
    class C6 {

        2147483647;

        g = v2;

    }
FuzzerInjectionPoint(8);
    const v7 = new C6();
FuzzerInjectionPoint(9);
    d8.serializer.serialize(v7);
FuzzerInjectionPoint(10);
    return a5;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
Int8Array[Symbol.toPrimitive] = f4;
FuzzerInjectionPoint(13);
const v15 = constructor(constructor, Symbol).load;
FuzzerInjectionPoint(14);
try { v15(Int8Array); } catch (e) {}