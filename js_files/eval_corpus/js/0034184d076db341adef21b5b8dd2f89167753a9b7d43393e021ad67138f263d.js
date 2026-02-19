
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /Pla?/muiy;
FuzzerInjectionPoint(2);
const v2 = -44881n >> -44881n;
FuzzerInjectionPoint(3);
const v4 = new Map();
FuzzerInjectionPoint(4);
v4.set(v0, v2);
FuzzerInjectionPoint(5);
function f7(a8) {
FuzzerInjectionPoint(6);
    class C9 {

        g = v4;

    }
FuzzerInjectionPoint(9);
    const v10 = new C9();
FuzzerInjectionPoint(10);
    d8.serializer.serialize(v10);
FuzzerInjectionPoint(11);
    return v10;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v15 = Symbol.toPrimitive;
FuzzerInjectionPoint(14);
Int8Array[v15] = f7;
FuzzerInjectionPoint(15);
const v18 = constructor(v0, v15, v0, v2).load;
FuzzerInjectionPoint(16);
try { v18(Int8Array); } catch (e) {}