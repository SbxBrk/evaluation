
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-12];
FuzzerInjectionPoint(2);
const v1 = [1706898722,10,11,-65536,-1873486416,1487403122,-4294967295,4];
FuzzerInjectionPoint(3);
const v3 = new Date(v1);
FuzzerInjectionPoint(4);
v3.setFullYear(v0, v1);
FuzzerInjectionPoint(5);
const v5 = v3.getUTCHours();
FuzzerInjectionPoint(6);
function f6() {
FuzzerInjectionPoint(7);
    const v9 = new Int8Array(5);
FuzzerInjectionPoint(8);
    return v9[3] !== v5;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f6();
FuzzerInjectionPoint(11);
f6();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(13);
f6();
FuzzerInjectionPoint(14);