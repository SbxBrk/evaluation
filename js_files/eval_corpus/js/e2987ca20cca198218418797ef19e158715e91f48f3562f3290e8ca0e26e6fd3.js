
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    p(a2, a3) {
FuzzerInjectionPoint(3);
    }

}
FuzzerInjectionPoint(5);
const v4 = /k/sgy;
FuzzerInjectionPoint(6);
function f5() {
FuzzerInjectionPoint(7);
    Int32Array.h = v4;
FuzzerInjectionPoint(8);
    const v7 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(9);
    try { v7.keys(); } catch (e) {}
FuzzerInjectionPoint(10);
    v7.push(v4);
FuzzerInjectionPoint(11);
    for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(12);
        Int32Array.e = v7;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f5();
FuzzerInjectionPoint(16);
f5();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(18);
f5();