
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
Uint16Array.toJSON = Uint8Array;
FuzzerInjectionPoint(4);
class C3 {

    constructor(a5) {
FuzzerInjectionPoint(6);
        const v8 = new Proxy(this, {});
FuzzerInjectionPoint(7);
        return v8;
FuzzerInjectionPoint(8);
    }

    m(a10) {
FuzzerInjectionPoint(10);
        function f11(a12, a13) {
FuzzerInjectionPoint(11);
            return Uint8Array;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        const v16 = ["function",this];
FuzzerInjectionPoint(14);
        Worker(f11, { arguments: v16, type: "function" });
FuzzerInjectionPoint(15);
    }

    [C1] = Uint16Array;

}
FuzzerInjectionPoint(18);
const v19 = new C3(Uint8Array);
FuzzerInjectionPoint(19);
try { v19.m(Uint16Array, C3, Uint16Array, C1, C1); } catch (e) {}