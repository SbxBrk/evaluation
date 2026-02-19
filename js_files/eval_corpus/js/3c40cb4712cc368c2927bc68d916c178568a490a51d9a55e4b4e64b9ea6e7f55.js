
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 0;
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    v1 = Array;
FuzzerInjectionPoint(4);
    function f4() {
FuzzerInjectionPoint(5);
        return Int8Array;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    new f4();
FuzzerInjectionPoint(8);
    let v7;
FuzzerInjectionPoint(9);
    try { v7 = Float64Array.apply(Int8Array, v1); } catch (e) {}
FuzzerInjectionPoint(10);
    return v7;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);