
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Symbol.toPrimitive;
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    class C5 {

    }
FuzzerInjectionPoint(5);
    const v6 = new C5();
FuzzerInjectionPoint(6);
    function f8() {
FuzzerInjectionPoint(7);
        return v6;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    function f9(a10) {
FuzzerInjectionPoint(10);
        v6.f = v2;
FuzzerInjectionPoint(11);
        return d8;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    Object.defineProperty(d8, "b", { get: f8, set: f9 });
FuzzerInjectionPoint(14);
    d8.b = d8;
FuzzerInjectionPoint(15);
    d8.serializer.serialize(v6);
FuzzerInjectionPoint(16);
    return Symbol;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
BigInt64Array[Symbol.toPrimitive] = f3;
FuzzerInjectionPoint(19);
try { Date.UTC(BigInt64Array); } catch (e) {}