
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = ([-4,-9223372036854775807,1,-1073741824,-360829539,8,536870912])[6];
FuzzerInjectionPoint(5);
function f4() {
FuzzerInjectionPoint(6);
    const t5 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(7);
    t5[1073741824] = f0;
FuzzerInjectionPoint(8);
    new Uint8ClampedArray(v2);
FuzzerInjectionPoint(9);
    return Uint8ClampedArray;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f4();
FuzzerInjectionPoint(12);
f4();
FuzzerInjectionPoint(13);