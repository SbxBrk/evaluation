
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Object.defineProperty(Int8Array, "global", { configurable: true, enumerable: true, value: "a" });
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v3 = f2.toLocaleString();
FuzzerInjectionPoint(4);
    const v4 = /Q0k/ug;
FuzzerInjectionPoint(5);
    function f5(a6, a7) {
FuzzerInjectionPoint(6);
        v4.__proto__ = Int8Array;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v8 = /xyz{1,}^xxx$/vgy;
FuzzerInjectionPoint(9);
    v8[Symbol.toPrimitive] = f5;
FuzzerInjectionPoint(10);
    v3.replace(v4, v8);
FuzzerInjectionPoint(11);
    return Int8Array;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);