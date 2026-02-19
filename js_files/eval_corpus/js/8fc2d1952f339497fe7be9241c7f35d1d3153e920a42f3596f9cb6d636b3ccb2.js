
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = BigInt64Array.prototype;
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    function f5(a6) {
FuzzerInjectionPoint(4);
        return v1;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    Object.defineProperty(Uint8Array, "exec", { writable: true, value: f5 });
FuzzerInjectionPoint(7);
    /zg/mdv[Symbol.replace].call(Uint8Array);
FuzzerInjectionPoint(8);
    return v1;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
try { f3(f3); } catch (e) {}
FuzzerInjectionPoint(11);