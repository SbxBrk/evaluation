
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1000;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    function f5() {
FuzzerInjectionPoint(5);
        let v6 = 10;
FuzzerInjectionPoint(6);
        v6++;
FuzzerInjectionPoint(7);
        const v8 = new Uint8ClampedArray(v6);
FuzzerInjectionPoint(8);
        return v8.join(v0);
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f5;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
function f10(a11) {
FuzzerInjectionPoint(13);
    return Uint8ClampedArray;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
Object.defineProperty(Int32Array, Symbol.toPrimitive, { get: f4, set: f10 });
FuzzerInjectionPoint(16);
this.parseInt(Int32Array);
FuzzerInjectionPoint(17);