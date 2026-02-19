
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(3354);
FuzzerInjectionPoint(2);
const v4 = new BigUint64Array();
FuzzerInjectionPoint(3);
function f7() {
FuzzerInjectionPoint(4);
    let {"g":v10,"length":v11,...v12} = v4;
FuzzerInjectionPoint(5);
    v2.copyWithin(-50997, 3354, v11);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f7();
FuzzerInjectionPoint(8);
f7();
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(10);
f7();
FuzzerInjectionPoint(11);