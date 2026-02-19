
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    let v3;
FuzzerInjectionPoint(4);
    try { v3 = v2.reduce(); } catch (e) {}
FuzzerInjectionPoint(5);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(6);
        v2[v4];
FuzzerInjectionPoint(7);
        v2[v3] = "valueOf";
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return v2;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v6 = f1();
FuzzerInjectionPoint(12);
v6[5] = v6;
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);