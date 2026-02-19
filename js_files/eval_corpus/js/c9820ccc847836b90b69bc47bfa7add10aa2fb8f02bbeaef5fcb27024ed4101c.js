
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    function f3() {
FuzzerInjectionPoint(3);
        const v4 = [11,-46062,11,8402];
FuzzerInjectionPoint(4);
        v4[4] = v4;
FuzzerInjectionPoint(5);
        const v5 = new BigUint64Array(2175, 2175, 2175);
FuzzerInjectionPoint(6);
        function f6(a7) {
FuzzerInjectionPoint(7);
            return BigUint64Array;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        Object.defineProperty(v5, "g", { enumerable: true, set: f6 });
FuzzerInjectionPoint(10);
        v4.length = 2175;
FuzzerInjectionPoint(11);
        v5[Symbol.toPrimitive];
FuzzerInjectionPoint(12);
        return f3;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    const v11 = f3();
FuzzerInjectionPoint(15);
    %OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(16);
    return v11;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f2();
FuzzerInjectionPoint(19);
f2();
FuzzerInjectionPoint(20);
f2();
FuzzerInjectionPoint(21);