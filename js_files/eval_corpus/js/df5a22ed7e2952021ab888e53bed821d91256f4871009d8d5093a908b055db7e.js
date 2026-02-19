
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
        v1 - v1;
FuzzerInjectionPoint(4);
        const v3 = /1foo(?<=bar)baz/mdviy;
FuzzerInjectionPoint(5);
        const v4 = /(\xed\xb0\x80)\x01/ms;
FuzzerInjectionPoint(6);
        const v5 = [1073741824,-536870912];
FuzzerInjectionPoint(7);
        function f6(a7) {
FuzzerInjectionPoint(8);
            const v8 = { a: v3, arguments: v5, a: v4 };
FuzzerInjectionPoint(9);
            return v1;
FuzzerInjectionPoint(10);
        }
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