
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v2 = Symbol.toPrimitive;
FuzzerInjectionPoint(4);
try { ("bigint").at(v2); } catch (e) {}
FuzzerInjectionPoint(5);
class C5 extends f0 {

}
FuzzerInjectionPoint(7);
function F6(a8) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v12 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(11);
new Float32Array(F6, ...v12, 4096);
FuzzerInjectionPoint(12);
const v15 = new Uint32Array();
FuzzerInjectionPoint(13);
function f17() {
FuzzerInjectionPoint(14);
    return v15;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
let v18 = undefined;
FuzzerInjectionPoint(17);
[v18,f17,...BigInt64Array] = f17();