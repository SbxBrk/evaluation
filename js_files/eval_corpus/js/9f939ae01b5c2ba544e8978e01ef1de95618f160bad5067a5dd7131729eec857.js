
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        let v5 = 10;
FuzzerInjectionPoint(4);
        --v5;
FuzzerInjectionPoint(5);
        const v7 = new Uint8ClampedArray(v5);
FuzzerInjectionPoint(6);
        return v7.join(1000);
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return f4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
function f9(a10) {
FuzzerInjectionPoint(11);
    return a10;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
Object.defineProperty(Int32Array, Symbol.toPrimitive, { get: f3, set: f9 });
FuzzerInjectionPoint(14);
this.parseInt(Int32Array);
FuzzerInjectionPoint(15);