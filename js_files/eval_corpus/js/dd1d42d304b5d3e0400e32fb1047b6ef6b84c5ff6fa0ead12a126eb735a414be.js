
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const t1 = [11,-46062,11,8402];
FuzzerInjectionPoint(3);
    t1[4] = BigUint64Array;
FuzzerInjectionPoint(4);
    function f4() {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    Math.floor(!f4);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v10 = Array(122);
FuzzerInjectionPoint(9);
const v11 = [3.0,-4.0,1.7976931348623157e+308,-1.0,-7.081833756406592];
FuzzerInjectionPoint(10);
v11.toString = f2;
FuzzerInjectionPoint(11);
function f12(a13, a14) {
FuzzerInjectionPoint(12);
    return { 3: v11, __proto__: v10 };
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v16 = f12();
FuzzerInjectionPoint(15);
const v17 = f12();
FuzzerInjectionPoint(16);
v17.slice(v16, v17);
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(18);
f2();
FuzzerInjectionPoint(19);