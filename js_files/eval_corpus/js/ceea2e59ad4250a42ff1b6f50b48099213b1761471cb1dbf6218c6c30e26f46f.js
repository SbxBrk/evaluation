
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = [0.2957183463044154,0.0,-1e-15,-Infinity,-2.0,1.7976931348623157e+308,-Infinity,2.220446049250313e-16];
FuzzerInjectionPoint(5);
function f3() {
FuzzerInjectionPoint(6);
    const v4 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(7);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(8);
        v4[v5];
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    v4.length = 8;
FuzzerInjectionPoint(11);
    return v2 instanceof f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f3();
FuzzerInjectionPoint(14);
f3();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(16);
f3();
FuzzerInjectionPoint(17);