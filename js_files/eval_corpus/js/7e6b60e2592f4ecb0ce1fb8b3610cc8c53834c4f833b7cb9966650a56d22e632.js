
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    function f3() {
FuzzerInjectionPoint(3);
        let v4 = 10;
FuzzerInjectionPoint(4);
        v4++;
FuzzerInjectionPoint(5);
        const v6 = new Uint8ClampedArray(v4);
FuzzerInjectionPoint(6);
        return v6.join(v4);
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return f3;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
function f8(a9) {
FuzzerInjectionPoint(11);
    return f8;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
Object.defineProperty(Int32Array, Symbol.toPrimitive, { get: f2, set: f8 });
FuzzerInjectionPoint(14);
this.parseInt(Int32Array);
FuzzerInjectionPoint(15);