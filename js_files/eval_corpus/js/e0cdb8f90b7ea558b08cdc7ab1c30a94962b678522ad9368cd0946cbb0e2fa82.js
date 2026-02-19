
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = f1.toLocaleString(Int8Array, Int8Array);
FuzzerInjectionPoint(3);
    const v3 = /Q0k/ug;
FuzzerInjectionPoint(4);
    function f4(a5, a6) {
FuzzerInjectionPoint(5);
        v3.__proto__ = Int8Array;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v7 = /xyz{1,}^xxx$/vgy;
FuzzerInjectionPoint(8);
    v7[Symbol.toPrimitive] = f4;
FuzzerInjectionPoint(9);
    v2.replace(v3, v7);
FuzzerInjectionPoint(10);
    return v2;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);