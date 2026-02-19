
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 0;
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    v1 = Uint8ClampedArray;
FuzzerInjectionPoint(4);
    function f4() {
FuzzerInjectionPoint(5);
        return f4;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    new f4();
FuzzerInjectionPoint(8);
    try { Float64Array.apply(Int8Array, v1); } catch (e) {}
FuzzerInjectionPoint(9);
    return f2;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);