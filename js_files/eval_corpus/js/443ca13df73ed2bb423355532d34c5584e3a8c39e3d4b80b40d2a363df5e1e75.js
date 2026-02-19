
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [f1,f1,f1,f1];
FuzzerInjectionPoint(3);
    function f4() {
FuzzerInjectionPoint(4);
        const v5 = new Uint16Array(v2);
FuzzerInjectionPoint(5);
        for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(6);
            if (!(BigUint64Array === v2)) {
FuzzerInjectionPoint(7);
                v5[Symbol.asyncIterator];
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        return v5;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f4();
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);