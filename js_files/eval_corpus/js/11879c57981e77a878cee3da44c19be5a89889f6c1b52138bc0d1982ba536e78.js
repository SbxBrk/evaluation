
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    const v6 = new Uint16Array(1772302001);
FuzzerInjectionPoint(3);
    const v8 = ({}).constructor;
FuzzerInjectionPoint(4);
    v8.entries(v6);
FuzzerInjectionPoint(5);
    return v8;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
BigInt64Array.constructor = f2;
FuzzerInjectionPoint(8);
const v10 = BigInt64Array.constructor;
FuzzerInjectionPoint(9);
try { v10(1772302001); } catch (e) {}
FuzzerInjectionPoint(10);