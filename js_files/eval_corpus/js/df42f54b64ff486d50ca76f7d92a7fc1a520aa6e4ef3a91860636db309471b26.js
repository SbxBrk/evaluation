
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return 1073741825;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f1.index = 1073741825;
FuzzerInjectionPoint(5);
function f2(a3) {
FuzzerInjectionPoint(6);
    return f1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
Object.defineProperty(Uint8Array, "exec", { writable: true, value: f2 });
FuzzerInjectionPoint(9);
/zg/mdv[Symbol.replace].call(Uint8Array);
FuzzerInjectionPoint(10);