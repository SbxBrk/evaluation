
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1.111455535702791e+308,-1.0886079242171564e+308,-1.7976931348623157e+308,-113.21658825867019,-5.961819009957243,5.165111391698352e+307];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(4);
        const v3 = [-53112,128,19342,3,268435439,6,9223372036854775807];
FuzzerInjectionPoint(5);
        try { ArrayBuffer.apply(v0, v3); } catch (e) {}
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return v0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);