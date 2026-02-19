
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        function f2() {
FuzzerInjectionPoint(4);
            return f0;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        const v5 = !f2;
FuzzerInjectionPoint(7);
        Math.tan(f2);
FuzzerInjectionPoint(8);
        -548394650 >>> v5;
FuzzerInjectionPoint(9);
        return v5;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    const v10 = Array(122);
FuzzerInjectionPoint(12);
    const v11 = [3.0,-4.0,1.7976931348623157e+308,-1.0,-7.081833756406592];
FuzzerInjectionPoint(13);
    v11.toString = f1;
FuzzerInjectionPoint(14);
    const v12 = { 3: v11, __proto__: v10 };
FuzzerInjectionPoint(15);
    v12.slice(v12, v12);
FuzzerInjectionPoint(16);
    %OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(17);
    f1();
FuzzerInjectionPoint(18);
    return f0;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);
f0();
FuzzerInjectionPoint(22);