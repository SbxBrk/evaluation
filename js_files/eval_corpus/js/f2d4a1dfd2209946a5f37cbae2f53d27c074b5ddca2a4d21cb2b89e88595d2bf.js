
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array(16);
FuzzerInjectionPoint(2);
let v3 = 0;
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    ({"length":v3,} = v2);
FuzzerInjectionPoint(5);
    return 16;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f4();
FuzzerInjectionPoint(8);
f4();
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(10);
f4();
FuzzerInjectionPoint(11);