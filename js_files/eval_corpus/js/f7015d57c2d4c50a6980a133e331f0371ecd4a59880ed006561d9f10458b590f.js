
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C1 extends f0 {

}
FuzzerInjectionPoint(6);
const v6 = new Uint32Array(3127);
FuzzerInjectionPoint(7);
try { C1.valueOf(C1, 256, C1); } catch (e) {}
FuzzerInjectionPoint(8);
function f9() {
FuzzerInjectionPoint(9);
    return v6;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
let v10 = undefined;
FuzzerInjectionPoint(12);
const v11 = f9();
FuzzerInjectionPoint(13);
v11[-14];
FuzzerInjectionPoint(14);
[v10,f9,...BigInt64Array] = v11;