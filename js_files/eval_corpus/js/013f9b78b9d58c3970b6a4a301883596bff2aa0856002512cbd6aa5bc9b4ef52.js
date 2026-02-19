
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
        for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(5);
            v2[f0];
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        return f0;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f1();
FuzzerInjectionPoint(10);
    f1();
FuzzerInjectionPoint(11);
    %OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(12);
    f1();
FuzzerInjectionPoint(13);
    return f0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
function f8(a9, a10) {
FuzzerInjectionPoint(16);
    gc({});
FuzzerInjectionPoint(17);
    return a10;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
Object.defineProperty(f0, Symbol.toPrimitive, { enumerable: true, value: f8 });
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);