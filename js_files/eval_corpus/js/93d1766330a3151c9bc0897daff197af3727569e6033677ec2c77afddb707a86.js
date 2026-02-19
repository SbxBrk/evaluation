
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [11,-46062,11,8402];
FuzzerInjectionPoint(3);
    v2[4] = BigUint64Array;
FuzzerInjectionPoint(4);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(5);
        v2[v3];
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v7 = Array(122);
FuzzerInjectionPoint(9);
const v8 = [3.0,-4.0,1.7976931348623157e+308,-1.0,-7.081833756406592];
FuzzerInjectionPoint(10);
v8.toString = f1;
FuzzerInjectionPoint(11);
function f9(a10, a11) {
FuzzerInjectionPoint(12);
    return { 3: v8, __proto__: v7 };
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v13 = f9();
FuzzerInjectionPoint(15);
const v14 = f9(v13, v8);
FuzzerInjectionPoint(16);
v14.slice(v13, v14);
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);