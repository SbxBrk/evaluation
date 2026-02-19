
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1;
FuzzerInjectionPoint(2);
try { v1 = BigUint64Array.call(BigUint64Array, BigUint64Array, BigUint64Array, BigUint64Array); } catch (e) {}
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    return this.parseInt(v1);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f2();
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);
v1--;
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);