
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int8Array(255);
FuzzerInjectionPoint(2);
v3.includes(5820);
FuzzerInjectionPoint(3);
function f5() {
FuzzerInjectionPoint(4);
    const v6 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(5);
    for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(6);
        const v8 = v6[v7];
FuzzerInjectionPoint(7);
        const v9 = v8 != v8;
FuzzerInjectionPoint(8);
        const v11 = !(v9 || v9);
FuzzerInjectionPoint(9);
        v11 && v11;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f5();
FuzzerInjectionPoint(13);
f5();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(15);
f5();
FuzzerInjectionPoint(16);