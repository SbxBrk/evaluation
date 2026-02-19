
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1034531425,-30057,268435440,916282122,65537];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    let v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
    v2++;
FuzzerInjectionPoint(5);
    return v2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v4 = f1();
FuzzerInjectionPoint(8);
function F5() {
FuzzerInjectionPoint(9);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
    v0[Symbol] %= v4;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
function f8(a9, a10) {
FuzzerInjectionPoint(13);
    new F5();
FuzzerInjectionPoint(14);
    return f1;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v12 = f8(v0, F5);
FuzzerInjectionPoint(17);
f8();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(19);
f8(v12, v12);
FuzzerInjectionPoint(20);