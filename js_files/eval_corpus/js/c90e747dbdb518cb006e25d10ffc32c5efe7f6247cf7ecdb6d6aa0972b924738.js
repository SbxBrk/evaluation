
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        const v5 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(4);
        return v5.join(4096);
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return f2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f7(a8) {
FuzzerInjectionPoint(9);
    return a8;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
Object.defineProperty(Int32Array, Symbol.toPrimitive, { get: f1, set: f7 });
FuzzerInjectionPoint(12);
this.parseInt(Int32Array);
FuzzerInjectionPoint(13);