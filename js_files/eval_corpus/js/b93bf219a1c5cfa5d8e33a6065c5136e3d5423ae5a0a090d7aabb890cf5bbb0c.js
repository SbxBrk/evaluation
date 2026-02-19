
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1;
FuzzerInjectionPoint(2);
try { v1 = Float64Array(Float64Array); } catch (e) {}
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    const v3 = [-865879.4747004735];
FuzzerInjectionPoint(5);
    function f4() {
FuzzerInjectionPoint(6);
        v3[9] ^= v1;
FuzzerInjectionPoint(7);
        return v1;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f4();
FuzzerInjectionPoint(10);
    f4();
FuzzerInjectionPoint(11);
    f4();
FuzzerInjectionPoint(12);
    return v3;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(17);
f2();
FuzzerInjectionPoint(18);