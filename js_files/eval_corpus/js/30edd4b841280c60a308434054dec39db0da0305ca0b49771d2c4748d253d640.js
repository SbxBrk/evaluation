
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f2(a3) {
FuzzerInjectionPoint(3);
        return f2;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    function f4() {
FuzzerInjectionPoint(6);
        return Float32Array;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v8 = ([-865879.4747004735]).fill.call(4294967296);
FuzzerInjectionPoint(9);
    v8[Symbol.toPrimitive] = f4;
FuzzerInjectionPoint(10);
    v8.toFixed();
FuzzerInjectionPoint(11);
    class C12 {

        209 = f2;

        static [Float32Array] = f1;

    }
FuzzerInjectionPoint(15);
    return f1;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(20);
f1();