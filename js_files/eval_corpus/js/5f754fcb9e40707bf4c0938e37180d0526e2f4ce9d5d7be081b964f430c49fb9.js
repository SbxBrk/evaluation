
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v6 = new BigInt64Array();
FuzzerInjectionPoint(3);
    let v7 = 0;
FuzzerInjectionPoint(4);
    function f8() {
FuzzerInjectionPoint(5);
        ({"length":v7,} = v6);
FuzzerInjectionPoint(6);
        return v6;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f8();
FuzzerInjectionPoint(9);
    new Uint32Array(a2, a4);
FuzzerInjectionPoint(10);
    return v7;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1(f1, Uint32Array, f1);
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);