
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(2248, { maxByteLength: 2248 });
FuzzerInjectionPoint(2);
const v6 = new Float64Array(v4);
FuzzerInjectionPoint(3);
function f7() {
FuzzerInjectionPoint(4);
    function f8(a9) {
FuzzerInjectionPoint(5);
        return ({ a: -4294967295 }).a;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return f8;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(v6, "valueOf", { configurable: true, get: f7 });
FuzzerInjectionPoint(10);
v6[102] = v6;
FuzzerInjectionPoint(11);
new Uint16Array(v6);
FuzzerInjectionPoint(12);