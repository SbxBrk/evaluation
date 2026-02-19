
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = Array();
FuzzerInjectionPoint(3);
    function f3() {
FuzzerInjectionPoint(4);
        return Array;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    function f4(a5) {
FuzzerInjectionPoint(7);
        return v2;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    Object.defineProperty(v2, 95, { get: f3, set: f4 });
FuzzerInjectionPoint(10);
    let [v7,,v8] = v2.concat();
FuzzerInjectionPoint(11);
    return v8;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);