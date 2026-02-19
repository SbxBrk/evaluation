
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = new Uint32Array(3127);
FuzzerInjectionPoint(5);
function f5() {
FuzzerInjectionPoint(6);
    return v3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
[f0,f5,...BigInt64Array] = f5();
FuzzerInjectionPoint(9);
const v7 = [];
FuzzerInjectionPoint(10);
v7[1] = v7;
FuzzerInjectionPoint(11);
try { JSON.stringify(v7); } catch (e) {}
FuzzerInjectionPoint(12);