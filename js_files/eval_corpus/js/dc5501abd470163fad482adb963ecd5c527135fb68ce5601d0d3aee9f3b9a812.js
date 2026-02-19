
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new BigInt64Array();
FuzzerInjectionPoint(2);
41 != 41;
FuzzerInjectionPoint(3);
undefined ?? undefined;
FuzzerInjectionPoint(4);
function f7() {
FuzzerInjectionPoint(5);
    const v8 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(6);
    try { v8.pop(); } catch (e) {}
FuzzerInjectionPoint(7);
    for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f7();
FuzzerInjectionPoint(11);
f7();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(13);
const v14 = f7();
FuzzerInjectionPoint(14);
v14 ?? v14;
FuzzerInjectionPoint(15);
new Float64Array();
FuzzerInjectionPoint(16);