
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Set();
FuzzerInjectionPoint(2);
let v3 = 1e-15;
FuzzerInjectionPoint(3);
const v6 = new Uint32Array();
FuzzerInjectionPoint(4);
new BigInt64Array();
FuzzerInjectionPoint(5);
function f11() {
FuzzerInjectionPoint(6);
    ({"length":v3,} = v6);
FuzzerInjectionPoint(7);
    const v13 = {};
FuzzerInjectionPoint(8);
    for (let v14 = 0; v14 < 5; v14++) {
FuzzerInjectionPoint(9);
        v14 && v14;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f11();
FuzzerInjectionPoint(13);
f11();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f11);
FuzzerInjectionPoint(15);
f11();
FuzzerInjectionPoint(16);