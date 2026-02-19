
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
try { new C2(..."MIN_SAFE_INTEGER", -2147483649, ..."MIN_SAFE_INTEGER"); } catch (e) {}
FuzzerInjectionPoint(4);
new BigInt64Array(257);
FuzzerInjectionPoint(5);
class C9 {

    static #p(a11, a12) {
FuzzerInjectionPoint(7);
    }

    static #g = C2;

    #c;

    #h = 30844n;

    static #f;

}
FuzzerInjectionPoint(13);
const v14 = %WasmArray();
FuzzerInjectionPoint(14);
gc();