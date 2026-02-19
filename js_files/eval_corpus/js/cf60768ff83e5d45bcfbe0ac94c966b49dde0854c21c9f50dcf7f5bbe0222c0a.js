
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    let v4 = new WebAssembly.Global({ value: "i32", mutable: true }, -401581884);
FuzzerInjectionPoint(3);
    function f5(a6) {
FuzzerInjectionPoint(4);
        return a2;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    v4[Symbol.toPrimitive] = f5;
FuzzerInjectionPoint(7);
    v4.value = v4;
FuzzerInjectionPoint(8);
    return Uint8ClampedArray;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
try { f1(Uint8ClampedArray); } catch (e) {}
FuzzerInjectionPoint(11);