
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /k/sgy;
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v3 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
    v3.push(v0);
FuzzerInjectionPoint(5);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(6);
        Int32Array.e = v3;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return v0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);