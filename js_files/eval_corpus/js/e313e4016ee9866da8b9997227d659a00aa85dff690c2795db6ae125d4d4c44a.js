
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v4 = new BigInt64Array(16);
FuzzerInjectionPoint(4);
let v5 = 0;
FuzzerInjectionPoint(5);
function f6() {
FuzzerInjectionPoint(6);
    ({"length":v5,} = v4);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
({}).valueOf();
FuzzerInjectionPoint(9);
f6();
FuzzerInjectionPoint(10);
f6();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(12);
f6();