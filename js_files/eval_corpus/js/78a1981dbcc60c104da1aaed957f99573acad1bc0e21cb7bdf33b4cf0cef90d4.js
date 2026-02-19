
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
        try {
FuzzerInjectionPoint(4);
            Reflect.apply(a1, a1, a1);
FuzzerInjectionPoint(5);
            Reflect.__proto__;
FuzzerInjectionPoint(6);
        } finally {
FuzzerInjectionPoint(7);
            const v7 = Int32Array(a1);
FuzzerInjectionPoint(8);
            function f8(a9, a10, a11) {
FuzzerInjectionPoint(9);
                const v12 = { d: v7 };
FuzzerInjectionPoint(10);
                return a2;
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        eval(a2);
FuzzerInjectionPoint(14);
    } catch(e15) {
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    return f0;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(21);
f0();
FuzzerInjectionPoint(22);