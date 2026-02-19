
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = [51673,-5,1884212910,43954,-2,268435440,10000,-2147483648,-1647332503,-16];
FuzzerInjectionPoint(2);
const v1 = {};
FuzzerInjectionPoint(3);
v0 = v1;
FuzzerInjectionPoint(4);
function f2() {
FuzzerInjectionPoint(5);
    const v3 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(6);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(7);
        let v5 = v3[v4];
FuzzerInjectionPoint(8);
        const v6 = v5++;
FuzzerInjectionPoint(9);
        v0 = v6;
FuzzerInjectionPoint(10);
        delete v3[v6];
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return v1;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(17);
f2();
FuzzerInjectionPoint(18);