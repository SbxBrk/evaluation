
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
        const v2 = /1foo(?<=bar)baz/mdviy;
FuzzerInjectionPoint(4);
        const v3 = /(\xed\xb0\x80)\x01/ms;
FuzzerInjectionPoint(5);
        const v4 = [1073741824,-536870912];
FuzzerInjectionPoint(6);
        function f5(a6) {
FuzzerInjectionPoint(7);
            const v7 = { a: v2, arguments: v4, a: v3 };
FuzzerInjectionPoint(8);
            return v1;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        v1 || v1;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return f0;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);