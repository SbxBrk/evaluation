
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
        f0(a2, a3, a3);
FuzzerInjectionPoint(4);
    } catch(e5) {
FuzzerInjectionPoint(5);
        const v6 = {};
FuzzerInjectionPoint(6);
        const v8 = d8.serializer;
FuzzerInjectionPoint(7);
        const v10 = /0L\w|\d?/mugiy;
FuzzerInjectionPoint(8);
        const v11 = /[jfoo(?<!bar)baz]/udsy;
FuzzerInjectionPoint(9);
        ("ZzKe").slice(v10, Uint8ClampedArray).split(v11);
FuzzerInjectionPoint(10);
        v8.serialize;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return a3;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0(f0, f0, f0);
FuzzerInjectionPoint(15);