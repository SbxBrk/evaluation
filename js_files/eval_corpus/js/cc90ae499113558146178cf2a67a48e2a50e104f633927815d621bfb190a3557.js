
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C12 {

    get d() {
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
Int32Array[11] **= 256;
FuzzerInjectionPoint(9);
/\11/msgiy;
FuzzerInjectionPoint(10);
let v15;
FuzzerInjectionPoint(11);
try { v15 = WeakSet.n(); } catch (e) {}
FuzzerInjectionPoint(12);
const v16 = v15 ?? v15;
FuzzerInjectionPoint(13);
f0(Int16Array, v16);
FuzzerInjectionPoint(14);
f0(Int16Array);
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(16);
f0(Int16Array, v16);