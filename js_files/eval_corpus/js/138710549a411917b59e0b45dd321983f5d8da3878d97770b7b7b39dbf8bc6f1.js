
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function F2(a4, a5) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    F2.groups = a1;
FuzzerInjectionPoint(6);
    return F2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
Object.defineProperty(Uint8Array, "exec", { writable: true, value: f0 });
FuzzerInjectionPoint(9);
/zg/mdv[Symbol.replace].call(Uint8Array);
FuzzerInjectionPoint(10);