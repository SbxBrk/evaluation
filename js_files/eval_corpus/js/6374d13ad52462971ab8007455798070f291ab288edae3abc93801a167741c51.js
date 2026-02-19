
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1.3533266316660724e+307,-1.6448651853558222e+308,-1.210001764166325,0.6947746282687604];
FuzzerInjectionPoint(2);
const v1 = [-11.492938984629404,117416.43943426339,-1000000.0];
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    for (const v7 in v0) {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return -7.491857518337763;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v11 = Symbol.toPrimitive;
FuzzerInjectionPoint(9);
v1[v11] = f2;
FuzzerInjectionPoint(10);
function f14(a15, a16, a17, a18) {
FuzzerInjectionPoint(11);
    const v19 = { [v1]: 38347 };
FuzzerInjectionPoint(12);
    return f14;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f14(v1, v11, f14(f2, 64711, v11, v11), v0);
FuzzerInjectionPoint(15);