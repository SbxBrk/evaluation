
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(4);
        v1[f0];
FuzzerInjectionPoint(5);
        const v4 = [1000000.0,128.27171097499968,1000000.0,-0.0,37.7133214126809,3.524437328103886,NaN];
FuzzerInjectionPoint(6);
        function f5(a6, a7) {
FuzzerInjectionPoint(7);
            return v4[a6];
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return v1;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
function f9(a10, a11) {
FuzzerInjectionPoint(13);
    gc({});
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
Object.defineProperty(f0, Symbol.toPrimitive, { enumerable: true, value: f9 });
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);