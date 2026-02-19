
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    function F3(a5, a6) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    F3.index = -1.7976931348623157e+308;
FuzzerInjectionPoint(6);
    return F3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
Object.defineProperty(Uint8Array, "exec", { writable: true, value: f1 });
FuzzerInjectionPoint(9);
/zg/mdv[Symbol.replace].call(Uint8Array);
FuzzerInjectionPoint(10);