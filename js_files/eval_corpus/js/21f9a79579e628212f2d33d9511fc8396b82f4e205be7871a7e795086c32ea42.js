
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(2248, { maxByteLength: 2248 });
FuzzerInjectionPoint(2);
const v5 = new Float32Array(v4);
FuzzerInjectionPoint(3);
function f6() {
FuzzerInjectionPoint(4);
    function f7(a8) {
FuzzerInjectionPoint(5);
        return -4294967295;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return f7;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(v5, "valueOf", { configurable: true, get: f6 });
FuzzerInjectionPoint(10);
v5[102] = v5;
FuzzerInjectionPoint(11);
new Uint16Array(v5);
FuzzerInjectionPoint(12);