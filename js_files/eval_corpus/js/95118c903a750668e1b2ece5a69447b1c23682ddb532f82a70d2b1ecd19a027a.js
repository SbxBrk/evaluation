
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(2);
function f1(a2) {
FuzzerInjectionPoint(3);
    return 9n ^ 9n;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v0.valueOf = f1;
FuzzerInjectionPoint(6);
for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(7);
    v0 != v0[v5];
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);