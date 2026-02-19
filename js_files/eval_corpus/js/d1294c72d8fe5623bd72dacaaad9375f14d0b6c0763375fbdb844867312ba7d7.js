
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
    const v3 = !f1;
FuzzerInjectionPoint(6);
    Math.tan(f1);
FuzzerInjectionPoint(7);
    let v5 = Math.floor(v3);
FuzzerInjectionPoint(8);
    v5--;
FuzzerInjectionPoint(9);
    return v5;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v9 = Array(122);
FuzzerInjectionPoint(12);
const v10 = [3.0,-4.0,1.7976931348623157e+308,-1.0,-7.081833756406592];
FuzzerInjectionPoint(13);
v10.toString = f0;
FuzzerInjectionPoint(14);
const v11 = { 3: v10, __proto__: v9 };
FuzzerInjectionPoint(15);
v11.slice(v11, v11);
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);