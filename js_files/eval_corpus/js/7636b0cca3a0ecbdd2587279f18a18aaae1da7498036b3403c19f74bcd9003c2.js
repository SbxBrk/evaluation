
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(2);
function f1(a2) {
FuzzerInjectionPoint(3);
    let v3 = 9n;
FuzzerInjectionPoint(4);
    v3--;
FuzzerInjectionPoint(5);
    return v3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
v0.valueOf = f1;
FuzzerInjectionPoint(8);
for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(9);
    v0 != v0[v5];
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);