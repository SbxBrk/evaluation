
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array(0.3461622551559912);
FuzzerInjectionPoint(2);
const v4 = [-4294967296,-4294967296];
FuzzerInjectionPoint(3);
let v5;
FuzzerInjectionPoint(4);
try { v5 = v4.unshift(); } catch (e) {}
FuzzerInjectionPoint(5);
function f6() {
FuzzerInjectionPoint(6);
    try {
FuzzerInjectionPoint(7);
        v2[600796911] = -4294967296;
FuzzerInjectionPoint(8);
        v5 = 0.3461622551559912;
FuzzerInjectionPoint(9);
    } catch(e7) {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return v5;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f6();
FuzzerInjectionPoint(14);
f6();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(16);
f6();
FuzzerInjectionPoint(17);