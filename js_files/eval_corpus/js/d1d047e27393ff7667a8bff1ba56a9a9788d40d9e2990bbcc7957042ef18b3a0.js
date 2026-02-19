
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = {};
FuzzerInjectionPoint(2);
function F3(a5, a6, a7) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v10 = new Uint8ClampedArray(32);
FuzzerInjectionPoint(6);
function f11() {
FuzzerInjectionPoint(7);
    const v13 = [4,-61572,9,1957989437,1073741824,128,-2] >>> 32;
FuzzerInjectionPoint(8);
    for (let v14 = 0; v14 < 5; v14++) {
FuzzerInjectionPoint(9);
        v10[v13] = v14;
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