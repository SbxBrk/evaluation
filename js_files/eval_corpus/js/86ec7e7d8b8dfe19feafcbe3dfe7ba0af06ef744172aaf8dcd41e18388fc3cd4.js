
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = [257,257,666654439n,-5106n];
FuzzerInjectionPoint(2);
[666654439n,435409343,435409343];
FuzzerInjectionPoint(3);
[257,666654439n,v6,666654439n,-8n];
FuzzerInjectionPoint(4);
new Int8Array(435409343);
FuzzerInjectionPoint(5);
new BigUint64Array(257);
FuzzerInjectionPoint(6);
new Float64Array(114);
FuzzerInjectionPoint(7);
function f18() {
FuzzerInjectionPoint(8);
    const v19 = [11,-46062,11,8402];
FuzzerInjectionPoint(9);
    for (let v20 = 0; v20 < 5; v20++) {
FuzzerInjectionPoint(10);
        v19[v20];
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f18();
FuzzerInjectionPoint(14);
f18();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f18);
FuzzerInjectionPoint(16);
f18();
FuzzerInjectionPoint(17);