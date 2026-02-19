
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint16Array();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
        return arguments;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v8 = f3();
FuzzerInjectionPoint(7);
    v8.e = v8;
FuzzerInjectionPoint(8);
    for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(9);
        -Math.pow(Uint8Array, v1);
FuzzerInjectionPoint(10);
        let v15 = v10 & 9007199254740990;
FuzzerInjectionPoint(11);
        v15++;
FuzzerInjectionPoint(12);
        const v18 = new BigUint64Array(v8);
FuzzerInjectionPoint(13);
        v18[200];
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    const v20 = {};
FuzzerInjectionPoint(16);
    return v8;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f2();
FuzzerInjectionPoint(19);
f2();
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(21);
f2();
FuzzerInjectionPoint(22);