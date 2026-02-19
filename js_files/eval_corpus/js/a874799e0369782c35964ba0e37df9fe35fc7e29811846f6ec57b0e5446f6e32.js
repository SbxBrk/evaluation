
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [[-9223372036854775808,2147483647,129,-9223372036854775808]];
FuzzerInjectionPoint(2);
function f3(a4, a5) {
FuzzerInjectionPoint(3);
    return a4;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f6() {
FuzzerInjectionPoint(6);
    const v7 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(7);
    v7.splice("boolean");
FuzzerInjectionPoint(8);
    f3(...v7, ...v7, ...v2);
FuzzerInjectionPoint(9);
    return "boolean";
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f6();
FuzzerInjectionPoint(12);
f6();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(14);
f6();
FuzzerInjectionPoint(15);