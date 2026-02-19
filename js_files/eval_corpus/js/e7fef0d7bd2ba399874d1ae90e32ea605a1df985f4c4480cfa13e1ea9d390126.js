
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return f1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2() {
FuzzerInjectionPoint(5);
    return BigInt64Array;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
let v3;
FuzzerInjectionPoint(8);
try { v3 = f1.forEach(f2); } catch (e) {}
FuzzerInjectionPoint(9);
v3 ?? v3;
FuzzerInjectionPoint(10);
let v7 = new Uint32Array(3127);
FuzzerInjectionPoint(11);
function f8() {
FuzzerInjectionPoint(12);
    return v7;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
[v7,f8,...BigInt64Array] = f8();
FuzzerInjectionPoint(15);