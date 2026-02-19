
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(257, { maxByteLength: 257 });
FuzzerInjectionPoint(2);
const v6 = new Int32Array(v4);
FuzzerInjectionPoint(3);
function f7() {
FuzzerInjectionPoint(4);
    function f8(a9, a10) {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    v4["transfer"]();
FuzzerInjectionPoint(7);
    return f8;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(v6, "toString", { enumerable: true, get: f7 });
FuzzerInjectionPoint(10);
v6[56] = v6;
FuzzerInjectionPoint(11);