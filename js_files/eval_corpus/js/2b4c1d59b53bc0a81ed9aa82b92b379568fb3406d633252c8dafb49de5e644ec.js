
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new WeakMap();
FuzzerInjectionPoint(2);
for (let v6 = 0; v6 < 32; v6++) {
FuzzerInjectionPoint(3);
    v1["p" + v6] = v6;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
new Uint16Array(530781784);
FuzzerInjectionPoint(6);
v1[v1] -= 530781784;
FuzzerInjectionPoint(7);
try { v1.has(); } catch (e) {}
FuzzerInjectionPoint(8);
function f15(a16, a17, a18) {
FuzzerInjectionPoint(9);
    let v19 = 129;
FuzzerInjectionPoint(10);
    v19--;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
this.__proto__ = BigUint64Array;
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f15);
FuzzerInjectionPoint(14);
f15();
FuzzerInjectionPoint(15);