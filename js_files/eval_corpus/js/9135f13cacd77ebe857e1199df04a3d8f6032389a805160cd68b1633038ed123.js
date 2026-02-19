
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    return C0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v2 = [-65536,-15,51393,10,256,-39458,6,-4723];
FuzzerInjectionPoint(7);
v2[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(8);
const v5 = [v2];
FuzzerInjectionPoint(9);
const v10 = new ArrayBuffer(211, { maxByteLength: 1024 });
FuzzerInjectionPoint(10);
const v12 = new Uint32Array(v10);
FuzzerInjectionPoint(11);
try { v12.set(v5); } catch (e) {}