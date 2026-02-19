
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        return f0;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    -548394650 >>> !f1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v7 = Array(122);
FuzzerInjectionPoint(8);
const v8 = [3.0,-4.0,1.7976931348623157e+308,-1.0,-7.081833756406592];
FuzzerInjectionPoint(9);
v8.toString = f0;
FuzzerInjectionPoint(10);
const v9 = { 3: v8, __proto__: v7 };
FuzzerInjectionPoint(11);
v9.slice(v9, v9);
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);