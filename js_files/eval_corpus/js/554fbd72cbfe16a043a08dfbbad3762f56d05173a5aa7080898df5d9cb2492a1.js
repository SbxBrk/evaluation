
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 0.016151942093684535;
FuzzerInjectionPoint(2);
class C3 {

    static {
FuzzerInjectionPoint(4);
        try { this(); } catch (e) {}
FuzzerInjectionPoint(5);
        super.f;
FuzzerInjectionPoint(6);
    }

    static #valueOf(a8) {
FuzzerInjectionPoint(8);
        v0 = a8[1];
FuzzerInjectionPoint(9);
        Uint16Array(176);
FuzzerInjectionPoint(10);
        const v14 = new BigInt64Array();
FuzzerInjectionPoint(11);
        const v16 = new BigInt64Array(v14.subarray(), BigInt64Array, BigInt64Array);
FuzzerInjectionPoint(12);
        v16.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(13);
        BigInt64Array(3);
FuzzerInjectionPoint(14);
        const v23 = new Float32Array(130);
FuzzerInjectionPoint(15);
        return v23;
FuzzerInjectionPoint(16);
    }

}
FuzzerInjectionPoint(18);
try { C3(); } catch (e) {}
FuzzerInjectionPoint(19);
new C3();
FuzzerInjectionPoint(20);
const v26 = new C3();
FuzzerInjectionPoint(21);
v26.__defineSetter__(-476728.9353895132, C3);