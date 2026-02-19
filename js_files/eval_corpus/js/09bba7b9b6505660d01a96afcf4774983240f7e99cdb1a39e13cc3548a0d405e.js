
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    for (let [i9, i10] = (() => {
FuzzerInjectionPoint(3);
            10 >>> 10;
FuzzerInjectionPoint(4);
            return [0, 10];
FuzzerInjectionPoint(5);
        })();

        (() => {
FuzzerInjectionPoint(7);
            const v12 = (i10 % i10) / 512;
FuzzerInjectionPoint(8);
            function F13() {
FuzzerInjectionPoint(9);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            new F13();
FuzzerInjectionPoint(12);
            return v12 << 837;
FuzzerInjectionPoint(13);
        })();

        ) {
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    return 512;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f2(f2(), 512, 512);
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(20);
f2();