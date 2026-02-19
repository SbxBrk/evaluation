
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const t1 = [11,-46062,11,8402];
FuzzerInjectionPoint(3);
    t1[4] = BigUint64Array;
FuzzerInjectionPoint(4);
    function f3() {
FuzzerInjectionPoint(5);
        return BigUint64Array;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v6 = !f3;
FuzzerInjectionPoint(8);
    Math.tan(f3);
FuzzerInjectionPoint(9);
    -548394650 >>> v6;
FuzzerInjectionPoint(10);
    Math.floor(v6);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v12 = Array(122);
FuzzerInjectionPoint(13);
const v13 = [3.0,-4.0,1.7976931348623157e+308,-1.0,-7.081833756406592];
FuzzerInjectionPoint(14);
v13.toString = f1;
FuzzerInjectionPoint(15);
const v14 = { 3: v13, __proto__: v12 };
FuzzerInjectionPoint(16);
v14.slice(v14, v14);
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);