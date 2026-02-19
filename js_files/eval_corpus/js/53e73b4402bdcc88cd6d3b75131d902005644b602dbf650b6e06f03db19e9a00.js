
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const t1 = d8.test.FastCAPI;
FuzzerInjectionPoint(3);
    const v6 = new t1();
FuzzerInjectionPoint(4);
    v6.enforce_range_compare_i32(-9223372036854775808);
FuzzerInjectionPoint(5);
    return f2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Object.defineProperty(SharedArrayBuffer, "toString", { writable: true, configurable: true, value: f2 });
FuzzerInjectionPoint(8);
const v9 = new Int8Array();
FuzzerInjectionPoint(9);
try { v9.slice(Int8Array, SharedArrayBuffer); } catch (e) {}
FuzzerInjectionPoint(10);