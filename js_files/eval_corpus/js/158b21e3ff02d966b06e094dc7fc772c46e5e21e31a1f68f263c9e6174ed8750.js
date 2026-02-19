
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[];
FuzzerInjectionPoint(2);
let v3 = 9;
FuzzerInjectionPoint(3);
function f5() {
FuzzerInjectionPoint(4);
    const v7 = new Float32Array(Float64Array);
FuzzerInjectionPoint(5);
    v7[1];
FuzzerInjectionPoint(6);
    v3 = -9007199254740991;
FuzzerInjectionPoint(7);
    const v9 = /(x)(x)(x)\3*rFi*/muds;
FuzzerInjectionPoint(8);
    function F10(a12, a13, a14) {
FuzzerInjectionPoint(9);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
        this(a13, v9);
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    v7[1];
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f5();
FuzzerInjectionPoint(15);
f5();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(17);
f5();
FuzzerInjectionPoint(18);