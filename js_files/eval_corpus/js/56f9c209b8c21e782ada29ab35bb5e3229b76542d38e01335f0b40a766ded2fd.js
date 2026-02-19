
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v4 = new BigUint64Array(10);
FuzzerInjectionPoint(3);
    const v5 = v4.includes(0);
FuzzerInjectionPoint(4);
    let v6 = 0;
FuzzerInjectionPoint(5);
    while ((() => {
FuzzerInjectionPoint(6);
            const v8 = v6 < 6;
FuzzerInjectionPoint(7);
            for (let i11 = 0, i12 = 10; i12 % i12, i11;) {
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
            return v8;
FuzzerInjectionPoint(10);
        })()) {
FuzzerInjectionPoint(11);
        v6++;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return v5;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);